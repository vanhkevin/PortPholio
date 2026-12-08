-- Notes, resources and uploaded files per account: any signed-in user keeps their own.
-- Existing rows and files belong to the owner. New files are stored under "<user id>/...".

BEGIN;

-- roadmap_notes -------------------------------------------------------------------
ALTER TABLE roadmap_notes ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;

UPDATE roadmap_notes
SET user_id = (SELECT id FROM auth.users WHERE lower(email) = 'vanhleg2301@gmail.com')
WHERE user_id IS NULL;

ALTER TABLE roadmap_notes
  ALTER COLUMN user_id SET DEFAULT auth.uid(),
  ALTER COLUMN user_id SET NOT NULL;

CREATE INDEX IF NOT EXISTS roadmap_notes_user_idx ON roadmap_notes(user_id);

DROP POLICY IF EXISTS "Owner manages roadmap notes" ON roadmap_notes;
CREATE POLICY "Users manage their own notes"
  ON roadmap_notes FOR ALL TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));

-- roadmap_resources ---------------------------------------------------------------
ALTER TABLE roadmap_resources ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;

UPDATE roadmap_resources
SET user_id = (SELECT id FROM auth.users WHERE lower(email) = 'vanhleg2301@gmail.com')
WHERE user_id IS NULL;

ALTER TABLE roadmap_resources
  ALTER COLUMN user_id SET DEFAULT auth.uid(),
  ALTER COLUMN user_id SET NOT NULL;

CREATE INDEX IF NOT EXISTS roadmap_resources_user_idx ON roadmap_resources(user_id);

DROP POLICY IF EXISTS "Owner manages roadmap resources" ON roadmap_resources;
CREATE POLICY "Users manage their own resources"
  ON roadmap_resources FOR ALL TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));

-- storage: roadmap-files --------------------------------------------------------------
-- A user reaches files in their own folder; the owner also keeps the old "<YYYY-MM-DD>/..." files.
DROP POLICY IF EXISTS "Owner reads roadmap files" ON storage.objects;
DROP POLICY IF EXISTS "Owner uploads roadmap files" ON storage.objects;
DROP POLICY IF EXISTS "Owner deletes roadmap files" ON storage.objects;

CREATE POLICY "Users read their roadmap files"
  ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'roadmap-files' AND ((storage.foldername(name))[1] = (SELECT auth.uid())::text OR ((storage.foldername(name))[1] ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' AND public.is_roadmap_owner())));

CREATE POLICY "Users upload their roadmap files"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'roadmap-files' AND (storage.foldername(name))[1] = (SELECT auth.uid())::text);

CREATE POLICY "Users delete their roadmap files"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'roadmap-files' AND ((storage.foldername(name))[1] = (SELECT auth.uid())::text OR ((storage.foldername(name))[1] ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' AND public.is_roadmap_owner())));

COMMIT;
