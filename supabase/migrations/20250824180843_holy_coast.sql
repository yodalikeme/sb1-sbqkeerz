/*
  # Create advertisements table for dynamic ad management

  1. New Tables
    - `advertisements`
      - `id` (uuid, primary key)
      - `name` (text) - Advertisement name/title
      - `position` (text) - Where the ad should be displayed
      - `content` (text) - HTML content of the advertisement
      - `link_url` (text, optional) - URL to redirect when clicked
      - `is_active` (boolean) - Whether the ad is currently active
      - `start_date` (timestamptz, optional) - When to start showing the ad
      - `end_date` (timestamptz, optional) - When to stop showing the ad
      - `click_count` (integer) - Number of times the ad was clicked
      - `impression_count` (integer) - Number of times the ad was viewed
      - `created_at` (timestamptz) - When the ad was created
      - `updated_at` (timestamptz) - When the ad was last updated

  2. Security
    - Enable RLS on `advertisements` table
    - Add policies for authenticated users to manage ads
    - Add policy for public users to view active ads
*/

CREATE TABLE IF NOT EXISTS advertisements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  position text NOT NULL,
  content text NOT NULL,
  link_url text,
  is_active boolean DEFAULT true,
  start_date timestamptz,
  end_date timestamptz,
  click_count integer DEFAULT 0,
  impression_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE advertisements ENABLE ROW LEVEL SECURITY;

-- Policy for authenticated users to manage all advertisements
CREATE POLICY "Authenticated users can manage advertisements"
  ON advertisements
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Policy for public users to view active advertisements
CREATE POLICY "Public can view active advertisements"
  ON advertisements
  FOR SELECT
  TO public
  USING (
    is_active = true 
    AND (start_date IS NULL OR start_date <= now())
    AND (end_date IS NULL OR end_date >= now())
  );

-- Create updated_at trigger
CREATE TRIGGER update_advertisements_updated_at
  BEFORE UPDATE ON advertisements
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Insert some sample advertisements
INSERT INTO advertisements (name, position, content, is_active) VALUES
('Header Welcome Banner', 'header-banner', '<div class="bg-gradient-to-r from-teal-500 to-blue-600 text-white p-4 text-center"><h3 class="text-lg font-bold">Welcome to SA Lotto Results!</h3><p>Your trusted source for lottery information</p></div>', true),
('Sidebar Promotion', 'sidebar-top', '<div class="bg-yellow-100 border border-yellow-300 rounded-lg p-4 text-center"><h4 class="font-bold text-yellow-800">Play Responsibly</h4><p class="text-sm text-yellow-700">Remember to set limits and play within your means</p></div>', true),
('Footer Newsletter', 'footer-banner', '<div class="bg-gray-800 text-white p-6 text-center"><h4 class="text-lg font-bold mb-2">Stay Updated</h4><p class="mb-4">Get the latest lottery results delivered to your inbox</p><button class="bg-teal-600 hover:bg-teal-700 px-6 py-2 rounded">Subscribe</button></div>', false);