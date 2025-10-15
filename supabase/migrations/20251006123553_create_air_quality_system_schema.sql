/*
  # Air Quality Forecasting System Database Schema

  ## Overview
  Complete database schema for an AI/ML-based air quality forecasting system
  for Delhi and other Indian states, supporting NO₂ and O₃ predictions.

  ## New Tables

  1. **forecast_data**
     - Stores hourly air quality forecasts for pollutants
     - Columns: id, state, city, pollutant, timestamp, value, aqi_level, confidence_score, created_at

  2. **meteorological_data**
     - Stores weather data used for forecasting
     - Columns: id, state, city, timestamp, temperature, humidity, wind_speed, wind_direction, pressure, created_at

  3. **health_advisories**
     - Health guidance based on air quality levels
     - Columns: id, state, city, timestamp, aqi_level, advisory_type, message, severity, created_at

  4. **spatial_forecast**
     - Grid-based spatial forecast data for heatmaps
     - Columns: id, state, city, timestamp, latitude, longitude, pollutant, value, created_at

  5. **user_profiles**
     - User profile information
     - Columns: id, user_id, full_name, email, phone, role, organization, avatar_url, created_at, updated_at

  6. **user_preferences**
     - User settings and preferences
     - Columns: id, user_id, language, theme, units_gas, units_temp, units_wind, notify_health_alerts, etc.

  7. **policy_recommendations**
     - AI-generated policy recommendations
     - Columns: id, state, city, timestamp, recommendation_type, title, description, priority, impact_percentage, etc.

  8. **critical_alerts**
     - System-wide critical alerts
     - Columns: id, state, city, alert_type, title, message, severity, start_time, end_time, created_at

  9. **historical_data**
     - Historical air quality measurements
     - Columns: id, state, city, timestamp, pollutant, value, aqi_level, created_at

  ## Security
  - Enable RLS on all tables
  - Public read access for air quality data
  - Authenticated users can manage their own profiles and preferences

  ## Indexes
  - Timestamp indexes for time-series queries
  - State and city indexes for location filtering
  - Composite indexes for common query patterns
*/

-- Create forecast_data table
CREATE TABLE IF NOT EXISTS forecast_data (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  state text NOT NULL DEFAULT 'Delhi',
  city text NOT NULL,
  pollutant text NOT NULL,
  timestamp timestamptz NOT NULL,
  value numeric NOT NULL,
  aqi_level text NOT NULL,
  confidence_score numeric DEFAULT 0.85,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_forecast_state_city_time ON forecast_data(state, city, timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_forecast_pollutant ON forecast_data(pollutant, timestamp DESC);

ALTER TABLE forecast_data ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read forecast data"
  ON forecast_data FOR SELECT
  TO public
  USING (true);

-- Create meteorological_data table
CREATE TABLE IF NOT EXISTS meteorological_data (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  state text NOT NULL DEFAULT 'Delhi',
  city text NOT NULL,
  timestamp timestamptz NOT NULL,
  temperature numeric,
  humidity numeric,
  wind_speed numeric,
  wind_direction numeric,
  pressure numeric,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_meteo_state_city_time ON meteorological_data(state, city, timestamp DESC);

ALTER TABLE meteorological_data ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read meteorological data"
  ON meteorological_data FOR SELECT
  TO public
  USING (true);

-- Create health_advisories table
CREATE TABLE IF NOT EXISTS health_advisories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  state text NOT NULL DEFAULT 'Delhi',
  city text NOT NULL,
  timestamp timestamptz NOT NULL,
  aqi_level text NOT NULL,
  advisory_type text NOT NULL,
  message text NOT NULL,
  severity text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_health_state_city_time ON health_advisories(state, city, timestamp DESC);

ALTER TABLE health_advisories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read health advisories"
  ON health_advisories FOR SELECT
  TO public
  USING (true);

-- Create spatial_forecast table
CREATE TABLE IF NOT EXISTS spatial_forecast (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  state text NOT NULL DEFAULT 'Delhi',
  city text NOT NULL,
  timestamp timestamptz NOT NULL,
  latitude numeric NOT NULL,
  longitude numeric NOT NULL,
  pollutant text NOT NULL,
  value numeric NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_spatial_state_city_time ON spatial_forecast(state, city, timestamp DESC);

ALTER TABLE spatial_forecast ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read spatial forecast"
  ON spatial_forecast FOR SELECT
  TO public
  USING (true);

-- Create user_profiles table
CREATE TABLE IF NOT EXISTS user_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text DEFAULT '',
  email text DEFAULT '',
  phone text DEFAULT '',
  role text DEFAULT '',
  organization text DEFAULT '',
  avatar_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own profile"
  ON user_profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own profile"
  ON user_profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can insert own profile"
  ON user_profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Create user_preferences table
CREATE TABLE IF NOT EXISTS user_preferences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  language text DEFAULT 'English',
  theme text DEFAULT 'light',
  units_gas text DEFAULT 'µg/m³',
  units_temp text DEFAULT '°C',
  units_wind text DEFAULT 'km/h',
  notify_health_alerts boolean DEFAULT true,
  notify_policy_updates boolean DEFAULT true,
  notify_forecast_warnings boolean DEFAULT false,
  dashboard_widgets jsonb DEFAULT '{"healthIndex": true, "aqiMonitor": true, "gasLevels": true, "windDirection": false, "forecastMap": true}'::jsonb,
  data_refresh_interval text DEFAULT 'real-time',
  default_state text DEFAULT 'Delhi',
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE user_preferences ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own preferences"
  ON user_preferences FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own preferences"
  ON user_preferences FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can insert own preferences"
  ON user_preferences FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Create policy_recommendations table
CREATE TABLE IF NOT EXISTS policy_recommendations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  state text NOT NULL DEFAULT 'Delhi',
  city text NOT NULL,
  timestamp timestamptz NOT NULL,
  recommendation_type text NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  priority text NOT NULL,
  impact_percentage numeric,
  affected_population integer,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_policy_state_city_time ON policy_recommendations(state, city, timestamp DESC);

ALTER TABLE policy_recommendations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read policy recommendations"
  ON policy_recommendations FOR SELECT
  TO public
  USING (true);

-- Create critical_alerts table
CREATE TABLE IF NOT EXISTS critical_alerts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  state text NOT NULL DEFAULT 'Delhi',
  city text NOT NULL,
  alert_type text NOT NULL,
  title text NOT NULL,
  message text NOT NULL,
  severity text NOT NULL,
  start_time timestamptz NOT NULL,
  end_time timestamptz,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_alerts_state_city_time ON critical_alerts(state, city, start_time DESC);

ALTER TABLE critical_alerts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read critical alerts"
  ON critical_alerts FOR SELECT
  TO public
  USING (true);

-- Create historical_data table
CREATE TABLE IF NOT EXISTS historical_data (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  state text NOT NULL DEFAULT 'Delhi',
  city text NOT NULL,
  timestamp timestamptz NOT NULL,
  pollutant text NOT NULL,
  value numeric NOT NULL,
  aqi_level text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_historical_state_city_time ON historical_data(state, city, timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_historical_pollutant ON historical_data(pollutant, timestamp DESC);

ALTER TABLE historical_data ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read historical data"
  ON historical_data FOR SELECT
  TO public
  USING (true);