DROP POLICY IF EXISTS event_art_authenticated_read ON storage.objects;
CREATE POLICY event_art_visible_read ON storage.objects FOR SELECT TO authenticated
USING (bucket_id = 'event-art' AND (
  public.has_role(auth.uid(), 'admin'::public.app_role)
  OR EXISTS (SELECT 1 FROM public.events e WHERE e.image_url = 'event-art/' || storage.objects.name)
));
DROP POLICY IF EXISTS avatars_read_authenticated ON storage.objects;
CREATE POLICY avatars_read_campus ON storage.objects FOR SELECT TO authenticated
USING (bucket_id = 'avatars' AND (
  (storage.foldername(name))[1] = auth.uid()::text
  OR EXISTS (SELECT 1 FROM public.profiles p WHERE p.id::text = (storage.foldername(storage.objects.name))[1] AND p.college_domain = public.current_domain())
));