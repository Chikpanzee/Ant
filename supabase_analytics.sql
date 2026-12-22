-- Chạy đoạn SQL này 1 lần trong Supabase -> SQL Editor -> New Query -> Run
CREATE TABLE IF NOT EXISTS public.ant_analytics_sessions (
  session_id TEXT PRIMARY KEY,
  room_code TEXT DEFAULT 'SOLO',
  ip_hash TEXT DEFAULT 'unknown',
  device_label TEXT DEFAULT 'Unknown',
  os TEXT DEFAULT 'Unknown',
  browser TEXT DEFAULT 'Unknown',
  stay_sec INTEGER DEFAULT 0,
  total_clicks INTEGER DEFAULT 0,
  slash_rate REAL DEFAULT 0,
  tokens_used INTEGER DEFAULT 0,
  section_dwell JSONB DEFAULT '{}'::jsonb,
  section_clicks JSONB DEFAULT '{}'::jsonb,
  used_allergy_filter BOOLEAN DEFAULT FALSE,
  added_custom_dish BOOLEAN DEFAULT FALSE,
  clicked_map BOOLEAN DEFAULT FALSE,
  winner_dish TEXT,
  least_slashed_dishes JSONB DEFAULT '[]'::jsonb,
  last_screen TEXT DEFAULT 'P1',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.ant_analytics_sessions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow anon read analytics" ON public.ant_analytics_sessions;
CREATE POLICY "Allow anon read analytics"
  ON public.ant_analytics_sessions FOR SELECT
  TO anon USING (true);

DROP POLICY IF EXISTS "Allow anon insert analytics" ON public.ant_analytics_sessions;
CREATE POLICY "Allow anon insert analytics"
  ON public.ant_analytics_sessions FOR INSERT
  TO anon WITH CHECK (true);

DROP POLICY IF EXISTS "Allow anon update analytics" ON public.ant_analytics_sessions;
CREATE POLICY "Allow anon update analytics"
  ON public.ant_analytics_sessions FOR UPDATE
  TO anon USING (true) WITH CHECK (true);

GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON TABLE public.ant_analytics_sessions TO anon, authenticated;
NOTIFY pgrst, 'reload schema';
