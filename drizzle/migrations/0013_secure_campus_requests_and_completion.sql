-- Campus membership is derived from the confirmed authentication email, never a caller-supplied profile domain.
CREATE OR REPLACE FUNCTION public.current_domain()
RETURNS text
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  select lower(split_part(u.email, '@', 2))
  from auth.users u
  where u.id = auth.uid()
    and u.email_confirmed_at is not null
    and public.is_college_domain(lower(split_part(u.email, '@', 2)))
$$;

CREATE OR REPLACE FUNCTION public.ensure_profile(p_full_name text)
RETURNS public.profiles
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
declare v_email text; v_confirmed timestamptz; v_domain text; v_profile public.profiles;
begin
  select u.email, u.email_confirmed_at into v_email, v_confirmed
  from auth.users u where u.id = auth.uid();
  if v_email is null or v_confirmed is null then
    raise exception 'Confirm your college email before continuing';
  end if;
  v_domain := lower(split_part(v_email, '@', 2));
  if not public.is_college_domain(v_domain) then
    raise exception 'Only official college email addresses are allowed';
  end if;
  insert into public.profiles (id, full_name, college_domain)
  values (auth.uid(), coalesce(nullif(trim(p_full_name), ''), split_part(v_email, '@', 1)), v_domain)
  on conflict (id) do update set full_name = coalesce(nullif(trim(excluded.full_name), ''), public.profiles.full_name)
  returning * into v_profile;
  return v_profile;
end;
$$;

CREATE OR REPLACE FUNCTION public.enforce_profile_college_domain()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
declare v_email text; v_confirmed timestamptz; v_domain text;
begin
  -- Trusted administrative SQL may repair a profile without a browser session.
  if auth.uid() is null then
    if current_user not in ('postgres', 'service_role') then
      raise exception 'Not authenticated';
    end if;
    if not public.is_college_domain(new.college_domain) then
      raise exception 'Only official college email addresses are allowed';
    end if;
    return new;
  end if;
  if new.id <> auth.uid() then raise exception 'Not allowed'; end if;
  select u.email, u.email_confirmed_at into v_email, v_confirmed
  from auth.users u where u.id = auth.uid();
  if v_email is null or v_confirmed is null then
    raise exception 'Confirm your college email before continuing';
  end if;
  v_domain := lower(split_part(v_email, '@', 2));
  if not public.is_college_domain(v_domain) then
    raise exception 'Only official college email addresses are allowed';
  end if;
  new.college_domain := v_domain;
  return new;
end;
$$;

-- Repair any historical mismatch before closing the direct-insert path.
UPDATE public.profiles p
SET college_domain = lower(split_part(u.email, '@', 2))
FROM auth.users u
WHERE u.id = p.id
  and u.email_confirmed_at is not null
  and public.is_college_domain(lower(split_part(u.email, '@', 2)))
  and p.college_domain is distinct from lower(split_part(u.email, '@', 2));

REVOKE INSERT ON public.profiles FROM authenticated;
DROP POLICY IF EXISTS profiles_insert_own ON public.profiles;

-- A withdrawn applicant no longer reads the conversation; the organizer retains their own record.
CREATE OR REPLACE FUNCTION public.is_chat_member(p_chat_id bigint)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  select exists (
    select 1
    from public.chats c
    join public.tasks t on t.id = c.task_id
    where c.id = p_chat_id
      and (
        c.poster_id = auth.uid()
        or (
          c.applicant_id = auth.uid()
          and c.status <> 'Withdrawn'
          and (t.category::text = 'Hustle' or c.status = 'Accepted')
        )
      )
  )
$$;

-- Only an authenticated, active applicant can withdraw their own request.
CREATE OR REPLACE FUNCTION public.withdraw_request(p_chat_id bigint)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
declare v_chat public.chats; v_task public.tasks;
begin
  if auth.uid() is null then raise exception 'Not authenticated'; end if;
  if not public.is_active_user() then raise exception 'Your account is restricted'; end if;
  select * into v_chat from public.chats
  where id = p_chat_id and applicant_id = auth.uid();
  if v_chat.id is null then raise exception 'Not allowed'; end if;
  select * into v_task from public.tasks where id = v_chat.task_id;
  if v_task.category::text = 'Hustle' then raise exception 'Not allowed'; end if;
  if v_task.helper_id = auth.uid() then raise exception 'You are already confirmed for this post'; end if;
  if v_chat.status not in ('Pending','Accepted') then return; end if;
  update public.chats
  set status = 'Withdrawn', responded_at = now()
  where id = p_chat_id and applicant_id = auth.uid();
end;
$$;
REVOKE EXECUTE ON FUNCTION public.withdraw_request(bigint) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.withdraw_request(bigint) TO authenticated, service_role;

-- Do not disclose staff assignments to non-admin callers asking about somebody else.
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  select case
    when auth.uid() is null then false
    when _user_id = auth.uid() then exists (
      select 1 from public.user_roles where user_id = _user_id and role = _role
    )
    when exists (
      select 1 from public.user_roles where user_id = auth.uid() and role = 'admin'
    ) then exists (
      select 1 from public.user_roles where user_id = _user_id and role = _role
    )
    else false
  end
$$;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;

-- Account restrictions apply to administrators too.
CREATE OR REPLACE FUNCTION public.review_flag(p_flag_id bigint, p_guilty boolean)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
declare v_flag public.moderation_flags;
begin
  if not public.has_role(auth.uid(), 'admin') then raise exception 'Not allowed'; end if;
  if not public.is_active_user() then raise exception 'Your account is restricted'; end if;
  select * into v_flag from public.moderation_flags where id = p_flag_id;
  if v_flag is null then raise exception 'Flag not found'; end if;

  update public.moderation_flags
     set review_status = case when p_guilty then 'guilty' else 'cleared' end,
         reviewed_by = auth.uid(), reviewed_at = now()
   where id = p_flag_id;

  if p_guilty then
    update public.profiles set status = 'permanently_banned', suspended_until = null where id = v_flag.user_id;
  else
    update public.profiles set status = 'active', suspended_until = null where id = v_flag.user_id;
  end if;
end;
$$;

-- Use the cryptographic random source supplied by pgcrypto for handover codes.
CREATE OR REPLACE FUNCTION public.accept_applicant(p_chat_id bigint)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
declare v_chat public.chats; v_task public.tasks; v_random bytea; v_pin integer;
begin
  select * into v_chat from public.chats where id = p_chat_id;
  if v_chat.id is null or v_chat.poster_id <> auth.uid() then raise exception 'Not allowed'; end if;
  select * into v_task from public.tasks where id = v_chat.task_id;
  if v_task.status <> 'Open' then raise exception 'This task is no longer open'; end if;
  if v_task.category::text in ('Playground','Lounge') then
    raise exception 'Accept requests from the post page instead';
  end if;
  if v_task.category::text = 'Gigs' then
    if coalesce(v_task.listing_type, 'request') <> 'request' then
      raise exception 'Skill offers stay open for more students';
    end if;
    if v_chat.status <> 'Accepted' then raise exception 'Accept their request first'; end if;
  end if;
  v_random := extensions.gen_random_bytes(4);
  v_pin := 1000 + ((
    get_byte(v_random, 0)::bigint * 16777216
    + get_byte(v_random, 1)::bigint * 65536
    + get_byte(v_random, 2)::bigint * 256
    + get_byte(v_random, 3)::bigint
  ) % 9000)::int;
  update public.tasks set status = 'Accepted', helper_id = v_chat.applicant_id,
    accepted_at = now(), handshake_pin = v_pin
   where id = v_task.id;
  update public.chats set status = 'Accepted', responded_at = coalesce(responded_at, now()) where id = p_chat_id;
  update public.chats set status = 'Declined', responded_at = now()
   where task_id = v_task.id and id <> p_chat_id and status in ('Pending','Accepted');
end;
$$;

-- Only the SECURITY DEFINER handover function may create or alter a completed state.
DROP POLICY IF EXISTS tasks_update_own ON public.tasks;
CREATE POLICY tasks_update_own ON public.tasks
FOR UPDATE TO authenticated
USING (poster_id = auth.uid() AND public.is_active_user() AND status <> 'Completed')
WITH CHECK (
  poster_id = auth.uid()
  AND public.is_active_user()
  AND status <> 'Completed'
  AND completed_at IS NULL
);
