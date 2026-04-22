export interface User {
  id: number;
  email: string;
  username: string;
  full_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  certification_level: string;
  total_dives: number;
  total_depth_max: number;
  ndl_cert_number: string | null;
  created_at: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
  user: User;
}

export interface DiveSession {
  id: number;
  user_id: number;
  title: string;
  location: string | null;
  dive_date: string;
  duration_minutes: number;
  max_depth: number;
  avg_depth: number | null;
  water_temp: number | null;
  visibility: number | null;
  dive_type: string;
  notes: string | null;
  buddy: string | null;
  points_earned: number;
  created_at: string;
}

export interface CyberSession {
  id: number;
  user_id: number;
  game_mode: string;
  session_date: string;
  duration_minutes: number;
  score: number;
  accuracy: number | null;
  level_reached: number;
  is_ranked: boolean;
  rank_points_delta: number;
  notes: string | null;
  points_earned: number;
  created_at: string;
}

export interface TrainingLog {
  id: number;
  user_id: number;
  activity_type: string;
  title: string;
  log_date: string;
  duration_minutes: number;
  intensity: number;
  notes: string | null;
  completed: boolean;
  points_earned: number;
  created_at: string;
}

export interface DashboardStats {
  total_dives: number;
  total_dive_time: number;
  max_depth_ever: number;
  avg_depth: number;
  total_cyber_sessions: number;
  total_cyber_time: number;
  best_cyber_score: number;
  phygital_rating: number;
  achievements_count: number;
  streak_days: number;
  rank: string;
  rank_percentile: number;
}
