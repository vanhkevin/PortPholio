-- Study time per account and day: seconds the learner was active on /roadmap
-- (tab visible and an interaction in the last 2 minutes). Shown as "Study time" on the Study page.
-- Rows are only written through add_activity(), which adds to the day's total.

BEGIN;

CREATE TABLE IF NOT EXISTS roadmap_activity (
  user_id UUID NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  day DATE NOT NULL,
  seconds INT NOT NULL DEFAULT 0 CHECK (seconds >= 0 AND seconds <= 86400),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, day)
);

ALTER TABLE roadmap_activity ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users read their own activity" ON roadmap_activity;
CREATE POLICY "Users read their own activity"
  ON roadmap_activity FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()));

-- The day is the learner's local date, so it may be one day ahead of the server's UTC date.
-- Time kept offline is accepted for up to 30 days back. A day never passes 24 hours.
CREATE OR REPLACE FUNCTION public.add_activity(p_day DATE, p_seconds INT)
RETURNS INT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user UUID := auth.uid();
  v_total INT;
BEGIN
  IF v_user IS NULL THEN
    RAISE EXCEPTION 'not signed in';
  END IF;
  IF p_seconds IS NULL OR p_seconds <= 0 OR p_seconds > 3600 THEN
    RAISE EXCEPTION 'seconds out of range';
  END IF;
  IF p_day IS NULL OR p_day < CURRENT_DATE - 30 OR p_day > CURRENT_DATE + 1 THEN
    RAISE EXCEPTION 'day out of range';
  END IF;

  INSERT INTO roadmap_activity AS a (user_id, day, seconds)
  VALUES (v_user, p_day, p_seconds)
  ON CONFLICT (user_id, day) DO UPDATE
    SET seconds = LEAST(a.seconds + EXCLUDED.seconds, 86400), updated_at = NOW()
  RETURNING a.seconds INTO v_total;

  RETURN v_total;
END;
$$;

REVOKE ALL ON FUNCTION public.add_activity(DATE, INT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.add_activity(DATE, INT) TO authenticated;

COMMIT;
