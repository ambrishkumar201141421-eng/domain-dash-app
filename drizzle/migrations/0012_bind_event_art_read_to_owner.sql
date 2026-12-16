DROP POLICY event_art_visible_read ON storage.objects;

CREATE POLICY event_art_owner_read
ON storage.objects
FOR SELECT
TO authenticated
USING (
  bucket_id = 'event-art'
  AND (
    owner_id = (select auth.uid()::text)
    OR public.has_role(auth.uid(), 'admin'::public.app_role)
  )
);