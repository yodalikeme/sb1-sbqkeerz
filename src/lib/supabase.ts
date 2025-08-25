import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://itamubnguaeykdgobeai.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface Database {
  public: {
    Tables: {
      games: {
        Row: {
          id: string;
          name: string;
          logo_url: string | null;
          draw_days: string[];
          draw_time: string;
          background_color: string;
          number_color: string;
          bonus_color: string;
          total_balls: number;
          ball_range_min: number;
          ball_range_max: number;
          has_bonus_ball: boolean;
          bonus_ball_range_min: number | null;
          bonus_ball_range_max: number | null;
          bonus_ball_name: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          name: string;
          logo_url?: string | null;
          draw_days?: string[];
          draw_time?: string;
          background_color?: string;
          number_color?: string;
          bonus_color?: string;
          total_balls?: number;
          ball_range_min?: number;
          ball_range_max?: number;
          has_bonus_ball?: boolean;
          bonus_ball_range_min?: number | null;
          bonus_ball_range_max?: number | null;
          bonus_ball_name?: string | null;
        };
        Update: {
          id?: string;
          name?: string;
          logo_url?: string | null;
          draw_days?: string[];
          draw_time?: string;
          background_color?: string;
          number_color?: string;
          bonus_color?: string;
          total_balls?: number;
          ball_range_min?: number;
          ball_range_max?: number;
          has_bonus_ball?: boolean;
          bonus_ball_range_min?: number | null;
          bonus_ball_range_max?: number | null;
          bonus_ball_name?: string | null;
        };
      };
      draws: {
        Row: {
          id: string;
          game_id: string;
          draw_number: number;
          draw_date: string;
          numbers: number[];
          bonus_number: number | null;
          powerball: number | null;
          total_prize_pool: string;
          next_draw_date: string | null;
          estimated_jackpot: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          game_id: string;
          draw_number: number;
          draw_date: string;
          numbers: number[];
          bonus_number?: number | null;
          powerball?: number | null;
          total_prize_pool?: string;
          next_draw_date?: string | null;
          estimated_jackpot?: string;
        };
        Update: {
          id?: string;
          game_id?: string;
          draw_number?: number;
          draw_date?: string;
          numbers?: number[];
          bonus_number?: number | null;
          powerball?: number | null;
          total_prize_pool?: string;
          next_draw_date?: string | null;
          estimated_jackpot?: string;
        };
      };
      prize_divisions: {
        Row: {
          id: string;
          draw_id: string;
          division: number;
          match_description: string;
          winners: number;
          prize_per_winner: string;
          total_division_prize: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          draw_id: string;
          division: number;
          match_description: string;
          winners?: number;
          prize_per_winner?: string;
          total_division_prize?: string;
        };
        Update: {
          id?: string;
          draw_id?: string;
          division?: number;
          match_description?: string;
          winners?: number;
          prize_per_winner?: string;
          total_division_prize?: string;
        };
      };
    };
  };
}