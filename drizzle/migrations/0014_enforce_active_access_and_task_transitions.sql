CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
 SELECT CASE
 WHEN auth.uid() IS NULL OR NOT public.is_active_user() THEN false
 WHEN _user_id = auth.uid() THEN EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
 WHEN EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = auth.uid() AND role = 'admin') THEN EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
 ELSE false END
$$;
ALTER POLICY tasks_select_same_campus ON public.tasks USING (
 public.is_active_user() AND EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = tasks.poster_id AND p.college_domain = public.current_domain())
);
ALTER POLICY tasks_update_own ON public.tasks WITH CHECK (
 poster_id = auth.uid() AND public.is_active_user() AND completed_at IS NULL AND
 (status IN ('Cancelled', 'Expired') OR (status = 'Open' AND helper_id IS NULL AND accepted_at IS NULL))
);
ALTER POLICY tasks_insert_own ON public.tasks WITH CHECK (
 poster_id = auth.uid() AND public.is_active_user() AND status = 'Open' AND helper_id IS NULL
 AND handshake_pin IS NULL AND accepted_at IS NULL AND completed_at IS NULL
);
REVOKE UPDATE ON public.tasks FROM authenticated;
GRANT UPDATE (title, description, category, reward, expires_at, subcategory, listing_type, compensation, group_pref, group_size, planned_for, location_note, status) ON public.tasks TO authenticated;