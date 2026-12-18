ALTER POLICY notifications_select_own ON public.notifications TO authenticated USING (user_id = (select auth.uid()) AND (select public.is_active_user()));
ALTER POLICY notifications_update_own ON public.notifications TO authenticated USING (user_id = (select auth.uid()) AND (select public.is_active_user())) WITH CHECK (user_id = (select auth.uid()) AND (select public.is_active_user()));
ALTER POLICY moderation_flags_select_own ON public.moderation_flags TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));
ALTER POLICY event_art_owner_read ON storage.objects TO authenticated USING (bucket_id = 'event-art' AND (select public.is_active_user()) AND (owner_id = (select auth.uid()::text) OR (select public.has_role((select auth.uid()), 'admin'::public.app_role))));
CREATE OR REPLACE FUNCTION public.enforce_task_limit()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE active_count integer;
BEGIN
  IF new.status NOT IN ('Open', 'Accepted') OR (new.expires_at IS NOT NULL AND new.expires_at <= now()) THEN
    RETURN new;
  END IF;
  PERFORM pg_advisory_xact_lock(hashtextextended(new.poster_id::text, 0));
  SELECT count(*) INTO active_count FROM public.tasks
  WHERE poster_id = new.poster_id AND id IS DISTINCT FROM new.id
    AND status IN ('Open', 'Accepted') AND (expires_at IS NULL OR expires_at > now());
  IF active_count >= 3 THEN
    RAISE EXCEPTION 'You already have 3 active tasks. Complete or cancel one first.';
  END IF;
  RETURN new;
END;
$$;
DROP TRIGGER tasks_limit ON public.tasks;
CREATE TRIGGER tasks_limit BEFORE INSERT OR UPDATE OF status, expires_at, poster_id ON public.tasks FOR EACH ROW EXECUTE FUNCTION public.enforce_task_limit();