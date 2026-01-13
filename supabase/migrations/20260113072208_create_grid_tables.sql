/*
  # Create Grid Data Tables

  1. New Tables
    - `grids` - Stores grid configurations
    - `grid_rows` - Stores data rows
    - `grid_columns` - Stores column definitions

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users
*/

CREATE TABLE IF NOT EXISTS grids (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS grid_columns (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  grid_id uuid NOT NULL REFERENCES grids(id) ON DELETE CASCADE,
  name text NOT NULL,
  type text DEFAULT 'text',
  position integer NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS grid_rows (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  grid_id uuid NOT NULL REFERENCES grids(id) ON DELETE CASCADE,
  data jsonb NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE grids ENABLE ROW LEVEL SECURITY;
ALTER TABLE grid_columns ENABLE ROW LEVEL SECURITY;
ALTER TABLE grid_rows ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all access to grids"
  ON grids
  FOR ALL
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow all access to grid_columns"
  ON grid_columns
  FOR ALL
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow all access to grid_rows"
  ON grid_rows
  FOR ALL
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

INSERT INTO grids (name) VALUES ('Bitscale grid only') ON CONFLICT DO NOTHING;
