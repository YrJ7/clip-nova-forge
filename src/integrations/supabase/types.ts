export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      campaigns: {
        Row: {
          brand_id: string
          contest_prizes: Json | null
          created_at: string
          description: string | null
          end_date: string | null
          fixed_reward: number | null
          goal: string | null
          hashtags: string[] | null
          id: string
          max_length: number | null
          mentions: string[] | null
          min_length: number | null
          music_restriction: string | null
          platforms: string[] | null
          reference_videos: string[] | null
          reward_type: Database["public"]["Enums"]["reward_type"]
          specific_music: string | null
          start_date: string | null
          status: Database["public"]["Enums"]["campaign_status"] | null
          submission_count: number | null
          submission_limit: number | null
          title: string
          total_views: number | null
          updated_at: string
          viral_bonus: Json | null
        }
        Insert: {
          brand_id: string
          contest_prizes?: Json | null
          created_at?: string
          description?: string | null
          end_date?: string | null
          fixed_reward?: number | null
          goal?: string | null
          hashtags?: string[] | null
          id?: string
          max_length?: number | null
          mentions?: string[] | null
          min_length?: number | null
          music_restriction?: string | null
          platforms?: string[] | null
          reference_videos?: string[] | null
          reward_type?: Database["public"]["Enums"]["reward_type"]
          specific_music?: string | null
          start_date?: string | null
          status?: Database["public"]["Enums"]["campaign_status"] | null
          submission_count?: number | null
          submission_limit?: number | null
          title: string
          total_views?: number | null
          updated_at?: string
          viral_bonus?: Json | null
        }
        Update: {
          brand_id?: string
          contest_prizes?: Json | null
          created_at?: string
          description?: string | null
          end_date?: string | null
          fixed_reward?: number | null
          goal?: string | null
          hashtags?: string[] | null
          id?: string
          max_length?: number | null
          mentions?: string[] | null
          min_length?: number | null
          music_restriction?: string | null
          platforms?: string[] | null
          reference_videos?: string[] | null
          reward_type?: Database["public"]["Enums"]["reward_type"]
          specific_music?: string | null
          start_date?: string | null
          status?: Database["public"]["Enums"]["campaign_status"] | null
          submission_count?: number | null
          submission_limit?: number | null
          title?: string
          total_views?: number | null
          updated_at?: string
          viral_bonus?: Json | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          avg_views: number | null
          bio: string | null
          created_at: string
          display_name: string | null
          follower_count: number | null
          id: string
          industry: string | null
          social_links: Json | null
          updated_at: string
          user_id: string
          website: string | null
        }
        Insert: {
          avatar_url?: string | null
          avg_views?: number | null
          bio?: string | null
          created_at?: string
          display_name?: string | null
          follower_count?: number | null
          id?: string
          industry?: string | null
          social_links?: Json | null
          updated_at?: string
          user_id: string
          website?: string | null
        }
        Update: {
          avatar_url?: string | null
          avg_views?: number | null
          bio?: string | null
          created_at?: string
          display_name?: string | null
          follower_count?: number | null
          id?: string
          industry?: string | null
          social_links?: Json | null
          updated_at?: string
          user_id?: string
          website?: string | null
        }
        Relationships: []
      }
      submissions: {
        Row: {
          bonus_amount: number | null
          campaign_id: string
          created_at: string
          creator_id: string
          id: string
          likes: number | null
          platform: string
          rejection_reason: string | null
          shares: number | null
          status: Database["public"]["Enums"]["submission_status"] | null
          updated_at: string
          video_url: string
          views: number | null
        }
        Insert: {
          bonus_amount?: number | null
          campaign_id: string
          created_at?: string
          creator_id: string
          id?: string
          likes?: number | null
          platform: string
          rejection_reason?: string | null
          shares?: number | null
          status?: Database["public"]["Enums"]["submission_status"] | null
          updated_at?: string
          video_url: string
          views?: number | null
        }
        Update: {
          bonus_amount?: number | null
          campaign_id?: string
          created_at?: string
          creator_id?: string
          id?: string
          likes?: number | null
          platform?: string
          rejection_reason?: string | null
          shares?: number | null
          status?: Database["public"]["Enums"]["submission_status"] | null
          updated_at?: string
          video_url?: string
          views?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "submissions_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "brand" | "creator" | "admin"
      campaign_status: "draft" | "active" | "paused" | "completed"
      reward_type: "fixed" | "contest" | "viral"
      submission_status: "pending" | "approved" | "rejected" | "trending"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["brand", "creator", "admin"],
      campaign_status: ["draft", "active", "paused", "completed"],
      reward_type: ["fixed", "contest", "viral"],
      submission_status: ["pending", "approved", "rejected", "trending"],
    },
  },
} as const
