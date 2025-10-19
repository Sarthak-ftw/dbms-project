/*
  # PinGenie Database Schema

  ## Overview
  Complete database schema for PinGenie - AI-Powered Visual Discovery Platform
  
  ## Tables Created
  
  ### 1. profiles
  - Extends auth.users with profile information
  - Fields: id, username, full_name, avatar_url, bio, created_at, updated_at
  
  ### 2. boards
  - User-created collections of pins
  - Fields: id, user_id, title, description, cover_image_url, is_private, created_at, updated_at
  
  ### 3. pins
  - Core content items with images
  - Fields: id, user_id, board_id, title, description, image_url, source_url, created_at, updated_at
  
  ### 4. ai_tags
  - AI-generated tags from YOLO/CLIP
  - Fields: id, pin_id, tag_name, confidence_score, tag_type (object/style/color), created_at
  
  ### 5. pin_embeddings
  - Vector embeddings for similarity search
  - Fields: id, pin_id, embedding (jsonb for now, can be pgvector later), model_version
  
  ### 6. comments
  - User comments on pins
  - Fields: id, pin_id, user_id, content, parent_id (for replies), created_at, updated_at
  
  ### 7. likes
  - User likes on pins
  - Fields: id, pin_id, user_id, created_at
  
  ### 8. follows
  - User following relationships
  - Fields: id, follower_id, following_id, created_at
  
  ### 9. saved_pins
  - Pins saved to boards by users
  - Fields: id, user_id, pin_id, board_id, created_at

  ## Security
  - RLS enabled on all tables
  - Policies for authenticated users to manage their own content
  - Public read access where appropriate
  - Ownership verification for updates/deletes
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username text UNIQUE NOT NULL,
  full_name text,
  avatar_url text,
  bio text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Profiles are viewable by everyone"
  ON profiles FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Create boards table
CREATE TABLE IF NOT EXISTS boards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text,
  cover_image_url text,
  is_private boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE boards ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public boards are viewable by everyone"
  ON boards FOR SELECT
  TO authenticated
  USING (NOT is_private OR user_id = auth.uid());

CREATE POLICY "Users can insert own boards"
  ON boards FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own boards"
  ON boards FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own boards"
  ON boards FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create pins table
CREATE TABLE IF NOT EXISTS pins (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  board_id uuid REFERENCES boards(id) ON DELETE SET NULL,
  title text NOT NULL,
  description text,
  image_url text NOT NULL,
  source_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE pins ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Pins are viewable by everyone"
  ON pins FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert own pins"
  ON pins FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own pins"
  ON pins FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own pins"
  ON pins FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create ai_tags table
CREATE TABLE IF NOT EXISTS ai_tags (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pin_id uuid NOT NULL REFERENCES pins(id) ON DELETE CASCADE,
  tag_name text NOT NULL,
  confidence_score numeric(5,4),
  tag_type text NOT NULL CHECK (tag_type IN ('object', 'style', 'color', 'scene')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE ai_tags ENABLE ROW LEVEL SECURITY;

CREATE POLICY "AI tags are viewable by everyone"
  ON ai_tags FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert tags for their pins"
  ON ai_tags FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM pins
      WHERE pins.id = ai_tags.pin_id
      AND pins.user_id = auth.uid()
    )
  );

-- Create pin_embeddings table
CREATE TABLE IF NOT EXISTS pin_embeddings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pin_id uuid NOT NULL REFERENCES pins(id) ON DELETE CASCADE,
  embedding jsonb NOT NULL,
  model_version text DEFAULT 'clip-vit-base' NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(pin_id, model_version)
);

ALTER TABLE pin_embeddings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Embeddings are viewable by everyone"
  ON pin_embeddings FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert embeddings for their pins"
  ON pin_embeddings FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM pins
      WHERE pins.id = pin_embeddings.pin_id
      AND pins.user_id = auth.uid()
    )
  );

-- Create comments table
CREATE TABLE IF NOT EXISTS comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pin_id uuid NOT NULL REFERENCES pins(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  content text NOT NULL,
  parent_id uuid REFERENCES comments(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Comments are viewable by everyone"
  ON comments FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert own comments"
  ON comments FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own comments"
  ON comments FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own comments"
  ON comments FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create likes table
CREATE TABLE IF NOT EXISTS likes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pin_id uuid NOT NULL REFERENCES pins(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(pin_id, user_id)
);

ALTER TABLE likes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Likes are viewable by everyone"
  ON likes FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert own likes"
  ON likes FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own likes"
  ON likes FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create follows table
CREATE TABLE IF NOT EXISTS follows (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  follower_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  following_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(follower_id, following_id),
  CHECK (follower_id != following_id)
);

ALTER TABLE follows ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Follows are viewable by everyone"
  ON follows FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert own follows"
  ON follows FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = follower_id);

CREATE POLICY "Users can delete own follows"
  ON follows FOR DELETE
  TO authenticated
  USING (auth.uid() = follower_id);

-- Create saved_pins table
CREATE TABLE IF NOT EXISTS saved_pins (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  pin_id uuid NOT NULL REFERENCES pins(id) ON DELETE CASCADE,
  board_id uuid NOT NULL REFERENCES boards(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, pin_id, board_id)
);

ALTER TABLE saved_pins ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own saved pins"
  ON saved_pins FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own saved pins"
  ON saved_pins FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own saved pins"
  ON saved_pins FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_boards_user_id ON boards(user_id);
CREATE INDEX IF NOT EXISTS idx_pins_user_id ON pins(user_id);
CREATE INDEX IF NOT EXISTS idx_pins_board_id ON pins(board_id);
CREATE INDEX IF NOT EXISTS idx_ai_tags_pin_id ON ai_tags(pin_id);
CREATE INDEX IF NOT EXISTS idx_comments_pin_id ON comments(pin_id);
CREATE INDEX IF NOT EXISTS idx_comments_user_id ON comments(user_id);
CREATE INDEX IF NOT EXISTS idx_likes_pin_id ON likes(pin_id);
CREATE INDEX IF NOT EXISTS idx_likes_user_id ON likes(user_id);
CREATE INDEX IF NOT EXISTS idx_follows_follower_id ON follows(follower_id);
CREATE INDEX IF NOT EXISTS idx_follows_following_id ON follows(following_id);
CREATE INDEX IF NOT EXISTS idx_saved_pins_user_id ON saved_pins(user_id);
CREATE INDEX IF NOT EXISTS idx_saved_pins_pin_id ON saved_pins(pin_id);