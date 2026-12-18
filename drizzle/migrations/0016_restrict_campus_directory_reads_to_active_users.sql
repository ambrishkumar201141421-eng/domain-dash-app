ALTER POLICY profiles_select_same_campus ON public.profiles USING (
  id = auth.uid()
  OR (public.is_active_user() AND college_domain = public.current_domain())
);
ALTER POLICY participants_select_campus ON public.event_participants USING (
  user_id = auth.uid()
  OR (public.is_active_user() AND college_domain = public.current_domain())
);