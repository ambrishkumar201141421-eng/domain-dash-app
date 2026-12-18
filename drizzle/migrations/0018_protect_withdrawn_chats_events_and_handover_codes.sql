ALTER POLICY chats_select_participants ON public.chats USING (
 public.is_active_user() AND (auth.uid() = poster_id OR (auth.uid() = applicant_id AND status <> 'Withdrawn'))
);
ALTER POLICY events_select_visible ON public.events USING (
 public.is_active_user() AND (
  (status = 'published' AND (publish_at IS NULL OR publish_at <= now()) AND (expires_at IS NULL OR expires_at > now()) AND (campus_domain IS NULL OR campus_domain = public.current_domain()))
  OR public.has_role(auth.uid(), 'admin'::public.app_role)
 )
);
REVOKE SELECT ON public.tasks FROM PUBLIC, anon, authenticated;
REVOKE SELECT (handshake_pin) ON public.tasks FROM PUBLIC, anon, authenticated;
GRANT SELECT (id, poster_id, title, description, category, reward, status, helper_id, created_at, expires_at, accepted_at, completed_at, subcategory, listing_type, compensation, group_pref, group_size, planned_for, location_note) ON public.tasks TO authenticated;