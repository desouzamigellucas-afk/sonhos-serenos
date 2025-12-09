import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          is_diabetic: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          is_diabetic?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string | null;
          is_diabetic?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      sleep_records: {
        Row: {
          id: string;
          user_id: string;
          date: string;
          hours: number;
          quality: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          date: string;
          hours: number;
          quality: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          date?: string;
          hours?: number;
          quality?: number;
          created_at?: string;
        };
      };
      sleep_events: {
        Row: {
          id: string;
          user_id: string;
          sleep_record_id: string;
          event_type: string;
          time: string;
          intensity: number | null;
          duration: number | null;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          sleep_record_id: string;
          event_type: string;
          time: string;
          intensity?: number | null;
          duration?: number | null;
          notes?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          sleep_record_id?: string;
          event_type?: string;
          time?: string;
          intensity?: number | null;
          duration?: number | null;
          notes?: string | null;
          created_at?: string;
        };
      };
      routines: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          time: string;
          icon: string;
          completed: boolean;
          streak: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          time: string;
          icon: string;
          completed?: boolean;
          streak?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          time?: string;
          icon?: string;
          completed?: boolean;
          streak?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      hydration_logs: {
        Row: {
          id: string;
          user_id: string;
          timestamp: string;
          amount_ml: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          timestamp: string;
          amount_ml: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          timestamp?: string;
          amount_ml?: number;
          created_at?: string;
        };
      };
      facial_analysis: {
        Row: {
          id: string;
          user_id: string;
          date: string;
          dark_circles_score: number;
          fatigue_score: number;
          image_url: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          date: string;
          dark_circles_score: number;
          fatigue_score: number;
          image_url?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          date?: string;
          dark_circles_score?: number;
          fatigue_score?: number;
          image_url?: string | null;
          created_at?: string;
        };
      };
    };
  };
};
