/*
  # Create functions for advertisement tracking

  1. Functions
    - `increment_impression_count` - Increment impression count for an ad
    - `increment_click_count` - Increment click count for an ad

  2. Security
    - Functions can be called by public users for tracking
*/

-- Function to increment impression count
CREATE OR REPLACE FUNCTION increment_impression_count(ad_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  UPDATE advertisements 
  SET impression_count = impression_count + 1,
      updated_at = now()
  WHERE id = ad_id;
END;
$$;

-- Function to increment click count
CREATE OR REPLACE FUNCTION increment_click_count(ad_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  UPDATE advertisements 
  SET click_count = click_count + 1,
      updated_at = now()
  WHERE id = ad_id;
END;
$$;

-- Grant execute permissions to public for tracking
GRANT EXECUTE ON FUNCTION increment_impression_count(uuid) TO public;
GRANT EXECUTE ON FUNCTION increment_click_count(uuid) TO public;