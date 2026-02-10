export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          user_id: string;
          full_name: string | null;
          avatar_url: string | null;
          locale: string;
          currency: string;
          country: string;
          email: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          full_name?: string | null;
          avatar_url?: string | null;
          locale?: string;
          currency?: string;
          country?: string;
          email?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          full_name?: string | null;
          avatar_url?: string | null;
          locale?: string;
          currency?: string;
          country?: string;
          email?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      subscriptions: {
        Row: {
          id: string;
          user_id: string;
          service_name: string;
          category: string | null;
          monthly_cost: number;
          renewal_date: string | null;
          shared_with: string | null;
          status: string;
          last_used: string | null;
          total_usage_hours: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          service_name: string;
          category?: string | null;
          monthly_cost: number;
          renewal_date?: string | null;
          shared_with?: string | null;
          status?: string;
          last_used?: string | null;
          total_usage_hours?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          service_name?: string;
          category?: string | null;
          monthly_cost?: number;
          renewal_date?: string | null;
          shared_with?: string | null;
          status?: string;
          last_used?: string | null;
          total_usage_hours?: number;
          created_at?: string;
        };
      };
      usage_logs: {
        Row: {
          id: string;
          user_id: string;
          subscription_id: string;
          used_at: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          subscription_id: string;
          used_at: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          subscription_id?: string;
          used_at?: string;
          created_at?: string;
        };
      };
      settings: {
        Row: {
          id: string;
          user_id: string;
          email_renewal_7d: boolean;
          email_renewal_3d: boolean;
          email_renewal_1d: boolean;
          email_usage_alerts: boolean;
          email_weekly_summary: boolean;
          push_renewal_7d: boolean;
          push_renewal_3d: boolean;
          push_renewal_1d: boolean;
          push_usage_alerts: boolean;
          push_weekly_summary: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          email_renewal_7d?: boolean;
          email_renewal_3d?: boolean;
          email_renewal_1d?: boolean;
          email_usage_alerts?: boolean;
          email_weekly_summary?: boolean;
          push_renewal_7d?: boolean;
          push_renewal_3d?: boolean;
          push_renewal_1d?: boolean;
          push_usage_alerts?: boolean;
          push_weekly_summary?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["settings"]["Insert"]>;
      };
    };
  };
}

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Subscription = Database["public"]["Tables"]["subscriptions"]["Row"];
export type UsageLog = Database["public"]["Tables"]["usage_logs"]["Row"];
export type Settings = Database["public"]["Tables"]["settings"]["Row"];
