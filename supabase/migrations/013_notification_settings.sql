-- Notification settings of the owner (one row): the daily reminder can be turned off on its own, and
-- knowledge reminders send one glossary entry from the chosen areas at the chosen local times.
-- The Cloudflare Worker reads this row with the service role key (frontend/worker/index.ts).

CREATE TABLE IF NOT EXISTS notification_settings (
  id SMALLINT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  daily_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  knowledge_enabled BOOLEAN NOT NULL DEFAULT FALSE,
  -- Minutes after local midnight (9:30 = 570).
  knowledge_times SMALLINT[] NOT NULL DEFAULT '{540}'
    CHECK (cardinality(knowledge_times) BETWEEN 1 AND 6 AND 0 <= ALL (knowledge_times) AND 1439 >= ALL (knowledge_times)),
  knowledge_areas TEXT[] NOT NULL DEFAULT ARRAY['System design', 'Networking', 'Operating systems', 'Databases', 'AI engineering']
    CHECK (
      cardinality(knowledge_areas) >= 1
      AND knowledge_areas <@ ARRAY['Python', 'DSA', 'Networking', 'Operating systems', 'Databases', 'System design', 'AI engineering']
    ),
  lang TEXT NOT NULL DEFAULT 'en' CHECK (lang IN ('en', 'vi')),
  time_zone TEXT NOT NULL DEFAULT 'Asia/Ho_Chi_Minh' CHECK (char_length(time_zone) <= 64),
  -- When the last knowledge reminder went out, so each time is sent once.
  knowledge_sent_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE notification_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Owner manages notification settings"
  ON notification_settings FOR ALL TO authenticated
  USING (public.is_roadmap_owner())
  WITH CHECK (public.is_roadmap_owner());
