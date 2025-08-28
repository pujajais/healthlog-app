
-- =====================================================
-- HEALTHLOG GPT - SUPABASE COMPATIBLE SCHEMA
-- Privacy-first wellness journal with symptom tracking
-- Uses Supabase auth.users for authentication
-- =====================================================

-- 1) USER PROFILES - Personal information (linked to auth.users)
CREATE TABLE user_profiles (
  user_id            UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name       TEXT,
  date_of_birth      DATE,
  avatar_url         TEXT,
  onboarding_done    BOOLEAN DEFAULT FALSE,
  timezone           TEXT DEFAULT 'UTC',
  locale             TEXT DEFAULT 'en-US',
  created_at         TIMESTAMPTZ DEFAULT now()
);

-- 2) PRIVACY SETTINGS - Data control (IMMUTABLE)
CREATE TABLE privacy_settings (
  user_id            UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  allow_data_sale    BOOLEAN DEFAULT FALSE CHECK (allow_data_sale = FALSE), -- Cannot be TRUE
  allow_analytics    BOOLEAN DEFAULT FALSE,
  allow_research     BOOLEAN DEFAULT FALSE,
  auto_delete_days   INTEGER DEFAULT 0,
  privacy_version    TEXT NOT NULL DEFAULT '1.0',
  agreed_at          TIMESTAMPTZ DEFAULT now()
);

-- 3) USER PREFERENCES - App behavior
CREATE TABLE user_preferences (
  user_id            UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  -- Check-in behavior
  pain_check_after_days INTEGER DEFAULT 2,
  food_prompt_times  TIME[] DEFAULT ARRAY['08:00:00'::TIME, '18:00:00'::TIME],
  prompt_style       TEXT DEFAULT 'friendly',
  -- AI settings
  ai_personality     TEXT DEFAULT 'friendly',
  voice_enabled      BOOLEAN DEFAULT TRUE,
  -- Display
  dark_mode          BOOLEAN DEFAULT FALSE,
  text_size          TEXT DEFAULT 'medium'
);

-- 4) CHAT SESSIONS - Conversation containers
CREATE TABLE chat_sessions (
  session_id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id            UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  started_at         TIMESTAMPTZ DEFAULT now(),
  ended_at           TIMESTAMPTZ,
  session_type       TEXT DEFAULT 'check_in'
);

-- 5) MESSAGES - Conversation history
CREATE TABLE messages (
  message_id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id         UUID REFERENCES chat_sessions(session_id) ON DELETE CASCADE,
  user_id            UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  role               TEXT CHECK (role IN ('user', 'assistant')),
  content            TEXT NOT NULL,
  input_method       TEXT DEFAULT 'text',
  audio_url          TEXT,
  created_at         TIMESTAMPTZ DEFAULT now()
);

-- 6) SYMPTOM ENTRIES - Core wellness tracking
CREATE TABLE symptom_entries (
  entry_id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id            UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  session_id         UUID REFERENCES chat_sessions(session_id),
  message_id         UUID REFERENCES messages(message_id),
  
  -- User's description
  user_description   TEXT NOT NULL,
  occurred_at        TIMESTAMPTZ DEFAULT now(),
  
  -- Structured extraction
  symptom_type       TEXT,
  severity           INTEGER CHECK (severity BETWEEN 1 AND 5), -- 1-5 scale
  duration_minutes   INTEGER,
  
  -- AI assistance
  ai_tags            JSONB DEFAULT '[]',
  user_confirmed     BOOLEAN DEFAULT FALSE,
  
  created_at         TIMESTAMPTZ DEFAULT now()
);

-- 7) BODY LOCATIONS - 3D coordinate mapping
CREATE TABLE body_locations (
  location_id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entry_id           UUID REFERENCES symptom_entries(entry_id) ON DELETE CASCADE,
  body_region        TEXT,
  specific_spot      TEXT,
  coordinates_3d     JSONB -- {x, y, z, rotation}
);

-- 8) SENSATION REPORTS - Specific sensation tracking
CREATE TABLE sensation_reports (
  report_id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id            UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  location_id        UUID REFERENCES body_locations(location_id),
  
  sensation_type     TEXT CHECK (sensation_type IN 
    ('pain', 'tingling', 'burning', 'itching', 'throbbing', 'numbness', 'other')),
  intensity          INTEGER CHECK (intensity BETWEEN 1 AND 5),
  
  -- Follow-up tracking
  is_follow_up       BOOLEAN DEFAULT FALSE,
  previous_report_id UUID REFERENCES sensation_reports(report_id),
  change_status      TEXT CHECK (change_status IN ('better', 'worse', 'same', 'gone')),
  
  reported_at        TIMESTAMPTZ DEFAULT now()
);

-- 9) FOOD ENTRIES - Dietary tracking
CREATE TABLE food_entries (
  food_entry_id      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id            UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  
  entry_type         TEXT CHECK (entry_type IN ('food', 'drink')),
  item_name          TEXT NOT NULL,
  amount             TEXT,
  consumed_at        TIMESTAMPTZ DEFAULT now(),
  meal_type          TEXT,
  
  -- Optional correlation
  related_symptom_id UUID REFERENCES symptom_entries(entry_id),
  notes              TEXT
);

-- 10) ACTIVITY DATA - Optional sensor tracking (NO AI)
CREATE TABLE activity_data (
  activity_id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id            UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  
  -- Raw sensor data only
  steps              INTEGER,
  distance_meters    DECIMAL(10,2),
  active_minutes     INTEGER,
  heart_rate_avg     INTEGER,
  
  data_source        TEXT,
  recorded_date      DATE,
  synced_at          TIMESTAMPTZ DEFAULT now()
);

-- 11) FOLLOW UP PROMPTS - Friendly check-ins
CREATE TABLE follow_up_prompts (
  prompt_id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id            UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  
  prompt_type        TEXT CHECK (prompt_type IN 
    ('pain_check', 'food_reminder', 'symptom_follow_up')),
  
  original_entry_id  UUID REFERENCES symptom_entries(entry_id),
  prompt_text        TEXT, -- "How's that headache from yesterday?"
  
  sent_at            TIMESTAMPTZ DEFAULT now(),
  responded          BOOLEAN DEFAULT FALSE
);

-- 12) WELLNESS PATTERNS - Discovered correlations (NOT diagnoses)
CREATE TABLE wellness_patterns (
  pattern_id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id            UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  
  pattern_type       TEXT,
  description        TEXT, -- "Pain often occurs after dairy"
  confidence         DECIMAL(3,2),
  supporting_entries UUID[],
  
  detected_at        TIMESTAMPTZ DEFAULT now(),
  user_acknowledged  BOOLEAN DEFAULT FALSE
);

-- 13) ATTACHMENTS - Photos and files
CREATE TABLE attachments (
  attachment_id      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id            UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  entry_id           UUID REFERENCES symptom_entries(entry_id),
  
  file_type          TEXT CHECK (file_type IN ('image', 'pdf', 'audio')),
  file_url           TEXT NOT NULL,
  file_name          TEXT,
  uploaded_at        TIMESTAMPTZ DEFAULT now()
);

-- 14) REMINDERS - Check-in scheduling
CREATE TABLE reminders (
  reminder_id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id            UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  
  reminder_type      TEXT DEFAULT 'check_in',
  scheduled_time     TIME,
  frequency          TEXT DEFAULT 'daily',
  is_active          BOOLEAN DEFAULT TRUE,
  last_sent          TIMESTAMPTZ
);

-- 15) JOURNAL EXPORTS - Doctor sharing
CREATE TABLE journal_exports (
  export_id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id            UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  
  date_from          DATE,
  date_to            DATE,
  export_format      TEXT DEFAULT 'pdf',
  include_sections   TEXT[] DEFAULT ARRAY['symptoms', 'food', 'patterns'],
  file_url           TEXT,
  created_at         TIMESTAMPTZ DEFAULT now()
);

-- 16) PRIVACY CONSENTS - Legal tracking
CREATE TABLE privacy_consents (
  consent_id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id            UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  
  consent_type       TEXT,
  version            TEXT,
  agreed_at          TIMESTAMPTZ DEFAULT now(),
  ip_address         INET
);

-- =====================================================
-- INDEXES FOR PERFORMANCE
-- =====================================================

CREATE INDEX idx_entries_user_time ON symptom_entries(user_id, occurred_at DESC);
CREATE INDEX idx_food_user_time ON food_entries(user_id, consumed_at DESC);
CREATE INDEX idx_messages_session ON messages(session_id, created_at);
CREATE INDEX idx_sensation_user ON sensation_reports(user_id, reported_at DESC);
CREATE INDEX idx_patterns_user ON wellness_patterns(user_id, detected_at DESC);

-- =====================================================
-- ROW LEVEL SECURITY
-- =====================================================

-- Enable RLS on all tables
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE privacy_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE symptom_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE body_locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE sensation_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE food_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE follow_up_prompts ENABLE ROW LEVEL SECURITY;
ALTER TABLE wellness_patterns ENABLE ROW LEVEL SECURITY;
ALTER TABLE attachments ENABLE ROW LEVEL SECURITY;
ALTER TABLE reminders ENABLE ROW LEVEL SECURITY;
ALTER TABLE journal_exports ENABLE ROW LEVEL SECURITY;
ALTER TABLE privacy_consents ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for each table
CREATE POLICY "profiles_own_data" ON user_profiles 
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "privacy_own_data" ON privacy_settings 
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "preferences_own_data" ON user_preferences 
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "sessions_own_data" ON chat_sessions 
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "messages_own_data" ON messages 
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "entries_own_data" ON symptom_entries 
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "locations_own_data" ON body_locations 
  FOR ALL USING (auth.uid() = (
    SELECT user_id FROM symptom_entries WHERE entry_id = body_locations.entry_id
  ));

CREATE POLICY "sensations_own_data" ON sensation_reports 
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "food_own_data" ON food_entries 
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "activity_own_data" ON activity_data 
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "prompts_own_data" ON follow_up_prompts 
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "patterns_own_data" ON wellness_patterns 
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "attachments_own_data" ON attachments 
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "reminders_own_data" ON reminders 
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "exports_own_data" ON journal_exports 
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "consents_own_data" ON privacy_consents 
  FOR ALL USING (auth.uid() = user_id);

-- =====================================================
-- TRIGGER FOR PROFILE CREATION
-- =====================================================

-- Function to handle new user profile creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  -- Create user profile
  INSERT INTO public.user_profiles (user_id, display_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'display_name', NEW.email));
  
  -- Create privacy settings with secure defaults
  INSERT INTO public.privacy_settings (user_id)
  VALUES (NEW.id);
  
  -- Create user preferences with defaults
  INSERT INTO public.user_preferences (user_id)
  VALUES (NEW.id);
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new user profile creation
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
