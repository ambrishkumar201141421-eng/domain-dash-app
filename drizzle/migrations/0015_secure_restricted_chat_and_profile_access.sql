DROP POLICY chats_select_participants ON public.chats;
CREATE POLICY chats_select_participants ON public.chats FOR SELECT TO authenticated USING (public.is_active_user() AND (auth.uid() = poster_id OR auth.uid() = applicant_id));
CREATE OR REPLACE FUNCTION public.is_chat_member(p_chat_id bigint) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO public AS $$
 SELECT public.is_active_user() AND EXISTS (SELECT 1 FROM public.chats c JOIN public.tasks t ON t.id=c.task_id WHERE c.id=p_chat_id AND (c.poster_id=auth.uid() OR (c.applicant_id=auth.uid() AND c.status <> 'Withdrawn' AND (t.category::text='Hustle' OR c.status='Accepted'))))
$$;
CREATE OR REPLACE FUNCTION public.is_connection_member(p_interest_id bigint) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO public AS $$
 SELECT public.is_active_user() AND EXISTS (SELECT 1 FROM public.event_interests i WHERE i.id=p_interest_id AND i.status='accepted' AND (i.from_user=auth.uid() OR i.to_user=auth.uid()))
$$;
CREATE OR REPLACE FUNCTION public.get_handshake_pin(p_task_id bigint) RETURNS integer LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO public AS $$
DECLARE v_pin integer;
BEGIN
 IF auth.uid() IS NULL OR NOT public.is_active_user() THEN RAISE EXCEPTION 'Your account is restricted'; END IF;
 SELECT handshake_pin INTO v_pin FROM public.tasks WHERE id=p_task_id AND poster_id=auth.uid();
 RETURN v_pin;
END;
$$;
CREATE OR REPLACE FUNCTION public.complete_task(p_task_id bigint, p_pin integer) RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path TO public AS $$
DECLARE v_task public.tasks;
BEGIN
 IF auth.uid() IS NULL OR NOT public.is_active_user() THEN RAISE EXCEPTION 'Your account is restricted'; END IF;
 SELECT * INTO v_task FROM public.tasks WHERE id=p_task_id FOR UPDATE;
 IF v_task.id IS NULL OR v_task.helper_id IS DISTINCT FROM auth.uid() THEN RAISE EXCEPTION 'Not allowed'; END IF;
 IF v_task.status <> 'Accepted' THEN RAISE EXCEPTION 'Task is not in progress'; END IF;
 IF v_task.handshake_pin IS DISTINCT FROM p_pin THEN RETURN false; END IF;
 UPDATE public.tasks SET status='Completed', completed_at=now() WHERE id=p_task_id;
 RETURN true;
END;
$$;
REVOKE UPDATE ON public.profiles FROM authenticated;
REVOKE UPDATE (rating, ratings_count) ON public.profiles FROM authenticated;
GRANT UPDATE (full_name, avatar_url, theme_pref, notify_campus_tasks) ON public.profiles TO authenticated;