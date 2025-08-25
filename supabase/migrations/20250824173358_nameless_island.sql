/*
  # Create Lottery Database Schema

  1. New Tables
    - `games` - Store game configurations (LOTTO, POWERBALL, etc.)
    - `draws` - Store draw results with numbers and jackpots
    - `prize_divisions` - Store prize breakdown for each draw

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access (lottery data is public)
    - Add policies for authenticated admin write access

  3. Indexes
    - Add indexes for common queries (game_id, draw_date, draw_number)
*/

-- Create games table
CREATE TABLE IF NOT EXISTS games (
  id text PRIMARY KEY,
  name text NOT NULL,
  logo_url text,
  draw_days text[] NOT NULL DEFAULT '{}',
  draw_time text NOT NULL DEFAULT '21:00',
  background_color text NOT NULL DEFAULT 'bg-teal-600',
  number_color text NOT NULL DEFAULT 'bg-teal-500',
  bonus_color text NOT NULL DEFAULT 'bg-orange-500',
  total_balls integer NOT NULL DEFAULT 6,
  ball_range_min integer NOT NULL DEFAULT 1,
  ball_range_max integer NOT NULL DEFAULT 52,
  has_bonus_ball boolean NOT NULL DEFAULT false,
  bonus_ball_range_min integer,
  bonus_ball_range_max integer,
  bonus_ball_name text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create draws table
CREATE TABLE IF NOT EXISTS draws (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  game_id text NOT NULL REFERENCES games(id) ON DELETE CASCADE,
  draw_number integer NOT NULL,
  draw_date date NOT NULL,
  numbers integer[] NOT NULL DEFAULT '{}',
  bonus_number integer,
  powerball integer,
  total_prize_pool text NOT NULL DEFAULT 'R0',
  next_draw_date timestamptz,
  estimated_jackpot text NOT NULL DEFAULT 'R0',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(game_id, draw_number)
);

-- Create prize divisions table
CREATE TABLE IF NOT EXISTS prize_divisions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  draw_id uuid NOT NULL REFERENCES draws(id) ON DELETE CASCADE,
  division integer NOT NULL,
  match_description text NOT NULL,
  winners integer NOT NULL DEFAULT 0,
  prize_per_winner text NOT NULL DEFAULT 'R0',
  total_division_prize text NOT NULL DEFAULT 'R0',
  created_at timestamptz DEFAULT now()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_draws_game_id ON draws(game_id);
CREATE INDEX IF NOT EXISTS idx_draws_draw_date ON draws(draw_date DESC);
CREATE INDEX IF NOT EXISTS idx_draws_game_date ON draws(game_id, draw_date DESC);
CREATE INDEX IF NOT EXISTS idx_prize_divisions_draw_id ON prize_divisions(draw_id);

-- Enable Row Level Security
ALTER TABLE games ENABLE ROW LEVEL SECURITY;
ALTER TABLE draws ENABLE ROW LEVEL SECURITY;
ALTER TABLE prize_divisions ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access (lottery data is public information)
CREATE POLICY "Games are publicly readable"
  ON games
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Draws are publicly readable"
  ON draws
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Prize divisions are publicly readable"
  ON prize_divisions
  FOR SELECT
  TO public
  USING (true);

-- Create policies for authenticated admin write access
CREATE POLICY "Authenticated users can manage games"
  ON games
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can manage draws"
  ON draws
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can manage prize divisions"
  ON prize_divisions
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_games_updated_at
  BEFORE UPDATE ON games
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_draws_updated_at
  BEFORE UPDATE ON draws
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();