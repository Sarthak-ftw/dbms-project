export interface Profile {
  id: string;
  username: string;
  full_name?: string;
  avatar_url?: string;
  bio?: string;
  created_at: string;
  updated_at: string;
}

export interface Board {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  cover_image_url?: string;
  is_private: boolean;
  created_at: string;
  updated_at: string;
}

export interface Pin {
  id: string;
  user_id: string;
  board_id?: string;
  title: string;
  description?: string;
  image_url: string;
  source_url?: string;
  created_at: string;
  updated_at: string;
  profile?: Profile;
  likes_count?: number;
  comments_count?: number;
  is_liked?: boolean;
  ai_tags?: AITag[];
}

export interface AITag {
  id: string;
  pin_id: string;
  tag_name: string;
  confidence_score: number;
  tag_type: 'object' | 'style' | 'color' | 'scene';
  created_at: string;
}

export interface Comment {
  id: string;
  pin_id: string;
  user_id: string;
  content: string;
  parent_id?: string;
  created_at: string;
  updated_at: string;
  profile?: Profile;
  replies?: Comment[];
}

export interface Like {
  id: string;
  pin_id: string;
  user_id: string;
  created_at: string;
}

export interface Follow {
  id: string;
  follower_id: string;
  following_id: string;
  created_at: string;
}
