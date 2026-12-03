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
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      chats: {
        Row: {
          applicant_id: string
          created_at: string
          id: number
          poster_id: string
          responded_at: string | null
          status: string
          task_id: number
        }
        ComputedFields: never
        Insert: {
          applicant_id: string
          created_at?: string
          id?: never
          poster_id: string
          responded_at?: string | null
          status?: string
          task_id: number
        }
        Update: {
          applicant_id?: string
          created_at?: string
          id?: never
          poster_id?: string
          responded_at?: string | null
          status?: string
          task_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "chats_applicant_id_fkey"
            columns: ["applicant_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chats_poster_id_fkey"
            columns: ["poster_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chats_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      colleges: {
        Row: {
          domain: string
          name: string
          short_name: string
        }
        ComputedFields: never
        Insert: {
          domain: string
          name: string
          short_name: string
        }
        Update: {
          domain?: string
          name?: string
          short_name?: string
        }
        Relationships: []
      }
      connection_messages: {
        Row: {
          created_at: string
          id: number
          interest_id: number
          message_text: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: never
          interest_id: number
          message_text: string
          sender_id: string
        }
        Update: {
          created_at?: string
          id?: never
          interest_id?: number
          message_text?: string
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "connection_messages_interest_id_fkey"
            columns: ["interest_id"]
            isOneToOne: false
            referencedRelation: "event_interests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "connection_messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      event_interests: {
        Row: {
          created_at: string
          event_id: number
          from_user: string
          id: number
          responded_at: string | null
          status: string
          to_user: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_id: number
          from_user: string
          id?: never
          responded_at?: string | null
          status?: string
          to_user: string
        }
        Update: {
          created_at?: string
          event_id?: number
          from_user?: string
          id?: never
          responded_at?: string | null
          status?: string
          to_user?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_interests_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_interests_from_user_fkey"
            columns: ["from_user"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_interests_to_user_fkey"
            columns: ["to_user"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      event_participants: {
        Row: {
          availability: string | null
          college_domain: string
          college_year: string | null
          created_at: string
          event_id: number
          experience: string
          group_pref: string
          id: number
          intro: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          availability?: string | null
          college_domain?: string
          college_year?: string | null
          created_at?: string
          event_id: number
          experience?: string
          group_pref?: string
          id?: never
          intro?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          availability?: string | null
          college_domain?: string
          college_year?: string | null
          created_at?: string
          event_id?: number
          experience?: string
          group_pref?: string
          id?: never
          intro?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_participants_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_participants_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          campus_domain: string | null
          category: string
          created_at: string
          created_by: string | null
          cta_label: string
          cta_path: string | null
          description: string | null
          display_order: number
          ends_at: string | null
          expires_at: string | null
          headline: string | null
          id: number
          image_alt: string | null
          image_url: string | null
          is_featured: boolean
          is_official: boolean
          partner_finder: boolean
          publish_at: string | null
          slug: string
          starts_at: string | null
          status: Database["public"]["Enums"]["event_status"]
          subtitle: string | null
          title: string
          updated_at: string
          venue: string | null
        }
        ComputedFields: never
        Insert: {
          campus_domain?: string | null
          category?: string
          created_at?: string
          created_by?: string | null
          cta_label?: string
          cta_path?: string | null
          description?: string | null
          display_order?: number
          ends_at?: string | null
          expires_at?: string | null
          headline?: string | null
          id?: never
          image_alt?: string | null
          image_url?: string | null
          is_featured?: boolean
          is_official?: boolean
          partner_finder?: boolean
          publish_at?: string | null
          slug: string
          starts_at?: string | null
          status?: Database["public"]["Enums"]["event_status"]
          subtitle?: string | null
          title: string
          updated_at?: string
          venue?: string | null
        }
        Update: {
          campus_domain?: string | null
          category?: string
          created_at?: string
          created_by?: string | null
          cta_label?: string
          cta_path?: string | null
          description?: string | null
          display_order?: number
          ends_at?: string | null
          expires_at?: string | null
          headline?: string | null
          id?: never
          image_alt?: string | null
          image_url?: string | null
          is_featured?: boolean
          is_official?: boolean
          partner_finder?: boolean
          publish_at?: string | null
          slug?: string
          starts_at?: string | null
          status?: Database["public"]["Enums"]["event_status"]
          subtitle?: string | null
          title?: string
          updated_at?: string
          venue?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "events_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          chat_id: number
          created_at: string
          id: number
          message_text: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          chat_id: number
          created_at?: string
          id?: never
          message_text: string
          sender_id: string
        }
        Update: {
          chat_id?: number
          created_at?: string
          id?: never
          message_text?: string
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_chat_id_fkey"
            columns: ["chat_id"]
            isOneToOne: false
            referencedRelation: "chats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      moderation_flags: {
        Row: {
          content: string
          context: string
          created_at: string
          id: number
          matched_terms: string[]
          review_status: Database["public"]["Enums"]["flag_review_status"]
          reviewed_at: string | null
          reviewed_by: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          context?: string
          created_at?: string
          id?: never
          matched_terms?: string[]
          review_status?: Database["public"]["Enums"]["flag_review_status"]
          reviewed_at?: string | null
          reviewed_by?: string | null
          user_id: string
        }
        Update: {
          content?: string
          context?: string
          created_at?: string
          id?: never
          matched_terms?: string[]
          review_status?: Database["public"]["Enums"]["flag_review_status"]
          reviewed_at?: string | null
          reviewed_by?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "moderation_flags_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "moderation_flags_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          campus: string
          created_at: string
          id: number
          is_read: boolean
          message: string | null
          reward: string | null
          task_id: number | null
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          campus: string
          created_at?: string
          id?: never
          is_read?: boolean
          message?: string | null
          reward?: string | null
          task_id?: number | null
          title: string
          type?: string
          user_id: string
        }
        Update: {
          campus?: string
          created_at?: string
          id?: never
          is_read?: boolean
          message?: string | null
          reward?: string | null
          task_id?: number | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          college_domain: string
          created_at: string
          full_name: string
          id: string
          notify_campus_tasks: boolean
          rating: number
          ratings_count: number
          status: Database["public"]["Enums"]["account_status"]
          suspended_until: string | null
          theme_pref: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          college_domain: string
          created_at?: string
          full_name?: string
          id: string
          notify_campus_tasks?: boolean
          rating?: number
          ratings_count?: number
          status?: Database["public"]["Enums"]["account_status"]
          suspended_until?: string | null
          theme_pref?: string
        }
        Update: {
          avatar_url?: string | null
          college_domain?: string
          created_at?: string
          full_name?: string
          id?: string
          notify_campus_tasks?: boolean
          rating?: number
          ratings_count?: number
          status?: Database["public"]["Enums"]["account_status"]
          suspended_until?: string | null
          theme_pref?: string
        }
        Relationships: []
      }
      ratings: {
        Row: {
          comment: string | null
          created_at: string
          id: number
          reviewee_id: string
          reviewer_id: string
          stars: number
          task_id: number
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string
          id?: never
          reviewee_id: string
          reviewer_id: string
          stars: number
          task_id: number
        }
        Update: {
          comment?: string | null
          created_at?: string
          id?: never
          reviewee_id?: string
          reviewer_id?: string
          stars?: number
          task_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "ratings_reviewee_id_fkey"
            columns: ["reviewee_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ratings_reviewer_id_fkey"
            columns: ["reviewer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ratings_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      tasks: {
        Row: {
          accepted_at: string | null
          category: Database["public"]["Enums"]["task_category"]
          compensation: string | null
          completed_at: string | null
          created_at: string
          description: string | null
          expires_at: string | null
          group_pref: string | null
          group_size: number | null
          handshake_pin: number | null
          helper_id: string | null
          id: number
          listing_type: string | null
          location_note: string | null
          planned_for: string | null
          poster_id: string
          reward: string
          status: Database["public"]["Enums"]["task_status"]
          subcategory: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          category: Database["public"]["Enums"]["task_category"]
          compensation?: string | null
          completed_at?: string | null
          created_at?: string
          description?: string | null
          expires_at?: string | null
          group_pref?: string | null
          group_size?: number | null
          handshake_pin?: number | null
          helper_id?: string | null
          id?: never
          listing_type?: string | null
          location_note?: string | null
          planned_for?: string | null
          poster_id: string
          reward: string
          status?: Database["public"]["Enums"]["task_status"]
          subcategory?: string | null
          title: string
        }
        Update: {
          accepted_at?: string | null
          category?: Database["public"]["Enums"]["task_category"]
          compensation?: string | null
          completed_at?: string | null
          created_at?: string
          description?: string | null
          expires_at?: string | null
          group_pref?: string | null
          group_size?: number | null
          handshake_pin?: number | null
          helper_id?: string | null
          id?: never
          listing_type?: string | null
          location_note?: string | null
          planned_for?: string | null
          poster_id?: string
          reward?: string
          status?: Database["public"]["Enums"]["task_status"]
          subcategory?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "tasks_helper_id_fkey"
            columns: ["helper_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_poster_id_fkey"
            columns: ["poster_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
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
      accept_applicant: { Args: { p_chat_id: number }; Returns: undefined }
      can_message_chat: { Args: { p_chat_id: number }; Returns: boolean }
      complete_task: {
        Args: { p_pin: number; p_task_id: number }
        Returns: boolean
      }
      current_domain: { Args: Record<PropertyKey, never>; Returns: string }
      ensure_profile: {
        Args: { p_full_name: string }
        Returns: {
          avatar_url: string | null
          college_domain: string
          created_at: string
          full_name: string
          id: string
          notify_campus_tasks: boolean
          rating: number
          ratings_count: number
          status: Database["public"]["Enums"]["account_status"]
          suspended_until: string | null
          theme_pref: string
        }
        SetofOptions: {
          from: "*"
          to: "profiles"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      expire_verification: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      get_handshake_pin: { Args: { p_task_id: number }; Returns: number }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_active_user: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_chat_member: { Args: { p_chat_id: number }; Returns: boolean }
      is_college_domain: { Args: { p_domain: string }; Returns: boolean }
      is_connection_member: {
        Args: { p_interest_id: number }
        Returns: boolean
      }
      record_violation: {
        Args: { p_content: string; p_context?: string; p_terms: string[] }
        Returns: {
          avatar_url: string | null
          college_domain: string
          created_at: string
          full_name: string
          id: string
          notify_campus_tasks: boolean
          rating: number
          ratings_count: number
          status: Database["public"]["Enums"]["account_status"]
          suspended_until: string | null
          theme_pref: string
        }
        SetofOptions: {
          from: "*"
          to: "profiles"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      report_student: {
        Args: { p_context?: string; p_reason: string; p_user_id: string }
        Returns: undefined
      }
      request_to_join: { Args: { p_task_id: number }; Returns: number }
      respond_to_request: {
        Args: { p_accept: boolean; p_chat_id: number }
        Returns: undefined
      }
      review_flag: {
        Args: { p_flag_id: number; p_guilty: boolean }
        Returns: undefined
      }
      withdraw_request: { Args: { p_chat_id: number }; Returns: undefined }
    }
    Enums: {
      account_status: "active" | "in_verification" | "permanently_banned"
      app_role: "admin" | "moderator" | "user"
      event_status: "draft" | "published" | "archived"
      flag_review_status: "pending" | "guilty" | "cleared"
      task_category: "Hustle" | "Playground" | "Lounge" | "Gigs"
      task_status: "Open" | "Accepted" | "Completed" | "Expired" | "Cancelled"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      account_status: ["active", "in_verification", "permanently_banned"],
      app_role: ["admin", "moderator", "user"],
      event_status: ["draft", "published", "archived"],
      flag_review_status: ["pending", "guilty", "cleared"],
      task_category: ["Hustle", "Playground", "Lounge", "Gigs"],
      task_status: ["Open", "Accepted", "Completed", "Expired", "Cancelled"],
    },
  },
} as const
