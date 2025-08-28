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
    PostgrestVersion: "13.0.4"
  }
  public: {
    Tables: {
      activity_data: {
        Row: {
          active_minutes: number | null
          activity_id: string
          data_source: string | null
          distance_meters: number | null
          heart_rate_avg: number | null
          recorded_date: string | null
          steps: number | null
          synced_at: string | null
          user_id: string | null
        }
        Insert: {
          active_minutes?: number | null
          activity_id?: string
          data_source?: string | null
          distance_meters?: number | null
          heart_rate_avg?: number | null
          recorded_date?: string | null
          steps?: number | null
          synced_at?: string | null
          user_id?: string | null
        }
        Update: {
          active_minutes?: number | null
          activity_id?: string
          data_source?: string | null
          distance_meters?: number | null
          heart_rate_avg?: number | null
          recorded_date?: string | null
          steps?: number | null
          synced_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      attachments: {
        Row: {
          attachment_id: string
          entry_id: string | null
          file_name: string | null
          file_type: string | null
          file_url: string
          uploaded_at: string | null
          user_id: string | null
        }
        Insert: {
          attachment_id?: string
          entry_id?: string | null
          file_name?: string | null
          file_type?: string | null
          file_url: string
          uploaded_at?: string | null
          user_id?: string | null
        }
        Update: {
          attachment_id?: string
          entry_id?: string | null
          file_name?: string | null
          file_type?: string | null
          file_url?: string
          uploaded_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "attachments_entry_id_fkey"
            columns: ["entry_id"]
            isOneToOne: false
            referencedRelation: "symptom_entries"
            referencedColumns: ["entry_id"]
          },
        ]
      }
      body_locations: {
        Row: {
          body_region: string | null
          coordinates_3d: Json | null
          entry_id: string | null
          location_id: string
          specific_spot: string | null
        }
        Insert: {
          body_region?: string | null
          coordinates_3d?: Json | null
          entry_id?: string | null
          location_id?: string
          specific_spot?: string | null
        }
        Update: {
          body_region?: string | null
          coordinates_3d?: Json | null
          entry_id?: string | null
          location_id?: string
          specific_spot?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "body_locations_entry_id_fkey"
            columns: ["entry_id"]
            isOneToOne: false
            referencedRelation: "symptom_entries"
            referencedColumns: ["entry_id"]
          },
        ]
      }
      chat_sessions: {
        Row: {
          ended_at: string | null
          session_id: string
          session_type: string | null
          started_at: string | null
          user_id: string | null
        }
        Insert: {
          ended_at?: string | null
          session_id?: string
          session_type?: string | null
          started_at?: string | null
          user_id?: string | null
        }
        Update: {
          ended_at?: string | null
          session_id?: string
          session_type?: string | null
          started_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      follow_up_prompts: {
        Row: {
          original_entry_id: string | null
          prompt_id: string
          prompt_text: string | null
          prompt_type: string | null
          responded: boolean | null
          sent_at: string | null
          user_id: string | null
        }
        Insert: {
          original_entry_id?: string | null
          prompt_id?: string
          prompt_text?: string | null
          prompt_type?: string | null
          responded?: boolean | null
          sent_at?: string | null
          user_id?: string | null
        }
        Update: {
          original_entry_id?: string | null
          prompt_id?: string
          prompt_text?: string | null
          prompt_type?: string | null
          responded?: boolean | null
          sent_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "follow_up_prompts_original_entry_id_fkey"
            columns: ["original_entry_id"]
            isOneToOne: false
            referencedRelation: "symptom_entries"
            referencedColumns: ["entry_id"]
          },
        ]
      }
      food_entries: {
        Row: {
          amount: string | null
          consumed_at: string | null
          entry_type: string | null
          food_entry_id: string
          item_name: string
          meal_type: string | null
          notes: string | null
          related_symptom_id: string | null
          user_id: string | null
        }
        Insert: {
          amount?: string | null
          consumed_at?: string | null
          entry_type?: string | null
          food_entry_id?: string
          item_name: string
          meal_type?: string | null
          notes?: string | null
          related_symptom_id?: string | null
          user_id?: string | null
        }
        Update: {
          amount?: string | null
          consumed_at?: string | null
          entry_type?: string | null
          food_entry_id?: string
          item_name?: string
          meal_type?: string | null
          notes?: string | null
          related_symptom_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "food_entries_related_symptom_id_fkey"
            columns: ["related_symptom_id"]
            isOneToOne: false
            referencedRelation: "symptom_entries"
            referencedColumns: ["entry_id"]
          },
        ]
      }
      journal_exports: {
        Row: {
          created_at: string | null
          date_from: string | null
          date_to: string | null
          export_format: string | null
          export_id: string
          file_url: string | null
          include_sections: string[] | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          date_from?: string | null
          date_to?: string | null
          export_format?: string | null
          export_id?: string
          file_url?: string | null
          include_sections?: string[] | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          date_from?: string | null
          date_to?: string | null
          export_format?: string | null
          export_id?: string
          file_url?: string | null
          include_sections?: string[] | null
          user_id?: string | null
        }
        Relationships: []
      }
      messages: {
        Row: {
          audio_url: string | null
          content: string
          created_at: string | null
          input_method: string | null
          message_id: string
          role: string | null
          session_id: string | null
          user_id: string | null
        }
        Insert: {
          audio_url?: string | null
          content: string
          created_at?: string | null
          input_method?: string | null
          message_id?: string
          role?: string | null
          session_id?: string | null
          user_id?: string | null
        }
        Update: {
          audio_url?: string | null
          content?: string
          created_at?: string | null
          input_method?: string | null
          message_id?: string
          role?: string | null
          session_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "messages_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "chat_sessions"
            referencedColumns: ["session_id"]
          },
        ]
      }
      privacy_consents: {
        Row: {
          agreed_at: string | null
          consent_id: string
          consent_type: string | null
          ip_address: unknown | null
          user_id: string | null
          version: string | null
        }
        Insert: {
          agreed_at?: string | null
          consent_id?: string
          consent_type?: string | null
          ip_address?: unknown | null
          user_id?: string | null
          version?: string | null
        }
        Update: {
          agreed_at?: string | null
          consent_id?: string
          consent_type?: string | null
          ip_address?: unknown | null
          user_id?: string | null
          version?: string | null
        }
        Relationships: []
      }
      privacy_settings: {
        Row: {
          agreed_at: string | null
          allow_analytics: boolean | null
          allow_data_sale: boolean | null
          allow_research: boolean | null
          auto_delete_days: number | null
          privacy_version: string
          user_id: string
        }
        Insert: {
          agreed_at?: string | null
          allow_analytics?: boolean | null
          allow_data_sale?: boolean | null
          allow_research?: boolean | null
          auto_delete_days?: number | null
          privacy_version?: string
          user_id: string
        }
        Update: {
          agreed_at?: string | null
          allow_analytics?: boolean | null
          allow_data_sale?: boolean | null
          allow_research?: boolean | null
          auto_delete_days?: number | null
          privacy_version?: string
          user_id?: string
        }
        Relationships: []
      }
      reminders: {
        Row: {
          frequency: string | null
          is_active: boolean | null
          last_sent: string | null
          reminder_id: string
          reminder_type: string | null
          scheduled_time: string | null
          user_id: string | null
        }
        Insert: {
          frequency?: string | null
          is_active?: boolean | null
          last_sent?: string | null
          reminder_id?: string
          reminder_type?: string | null
          scheduled_time?: string | null
          user_id?: string | null
        }
        Update: {
          frequency?: string | null
          is_active?: boolean | null
          last_sent?: string | null
          reminder_id?: string
          reminder_type?: string | null
          scheduled_time?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      sensation_reports: {
        Row: {
          change_status: string | null
          intensity: number | null
          is_follow_up: boolean | null
          location_id: string | null
          previous_report_id: string | null
          report_id: string
          reported_at: string | null
          sensation_type: string | null
          user_id: string | null
        }
        Insert: {
          change_status?: string | null
          intensity?: number | null
          is_follow_up?: boolean | null
          location_id?: string | null
          previous_report_id?: string | null
          report_id?: string
          reported_at?: string | null
          sensation_type?: string | null
          user_id?: string | null
        }
        Update: {
          change_status?: string | null
          intensity?: number | null
          is_follow_up?: boolean | null
          location_id?: string | null
          previous_report_id?: string | null
          report_id?: string
          reported_at?: string | null
          sensation_type?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sensation_reports_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "body_locations"
            referencedColumns: ["location_id"]
          },
          {
            foreignKeyName: "sensation_reports_previous_report_id_fkey"
            columns: ["previous_report_id"]
            isOneToOne: false
            referencedRelation: "sensation_reports"
            referencedColumns: ["report_id"]
          },
        ]
      }
      symptom_entries: {
        Row: {
          ai_tags: Json | null
          created_at: string | null
          duration_minutes: number | null
          entry_id: string
          message_id: string | null
          occurred_at: string | null
          session_id: string | null
          severity: number | null
          symptom_type: string | null
          user_confirmed: boolean | null
          user_description: string
          user_id: string | null
        }
        Insert: {
          ai_tags?: Json | null
          created_at?: string | null
          duration_minutes?: number | null
          entry_id?: string
          message_id?: string | null
          occurred_at?: string | null
          session_id?: string | null
          severity?: number | null
          symptom_type?: string | null
          user_confirmed?: boolean | null
          user_description: string
          user_id?: string | null
        }
        Update: {
          ai_tags?: Json | null
          created_at?: string | null
          duration_minutes?: number | null
          entry_id?: string
          message_id?: string | null
          occurred_at?: string | null
          session_id?: string | null
          severity?: number | null
          symptom_type?: string | null
          user_confirmed?: boolean | null
          user_description?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "symptom_entries_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["message_id"]
          },
          {
            foreignKeyName: "symptom_entries_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "chat_sessions"
            referencedColumns: ["session_id"]
          },
        ]
      }
      user_preferences: {
        Row: {
          ai_personality: string | null
          dark_mode: boolean | null
          food_prompt_times: string[] | null
          pain_check_after_days: number | null
          prompt_style: string | null
          text_size: string | null
          user_id: string
          voice_enabled: boolean | null
        }
        Insert: {
          ai_personality?: string | null
          dark_mode?: boolean | null
          food_prompt_times?: string[] | null
          pain_check_after_days?: number | null
          prompt_style?: string | null
          text_size?: string | null
          user_id: string
          voice_enabled?: boolean | null
        }
        Update: {
          ai_personality?: string | null
          dark_mode?: boolean | null
          food_prompt_times?: string[] | null
          pain_check_after_days?: number | null
          prompt_style?: string | null
          text_size?: string | null
          user_id?: string
          voice_enabled?: boolean | null
        }
        Relationships: []
      }
      user_profiles: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          date_of_birth: string | null
          display_name: string | null
          locale: string | null
          onboarding_done: boolean | null
          timezone: string | null
          user_id: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          date_of_birth?: string | null
          display_name?: string | null
          locale?: string | null
          onboarding_done?: boolean | null
          timezone?: string | null
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          date_of_birth?: string | null
          display_name?: string | null
          locale?: string | null
          onboarding_done?: boolean | null
          timezone?: string | null
          user_id?: string
        }
        Relationships: []
      }
      wellness_patterns: {
        Row: {
          confidence: number | null
          description: string | null
          detected_at: string | null
          pattern_id: string
          pattern_type: string | null
          supporting_entries: string[] | null
          user_acknowledged: boolean | null
          user_id: string | null
        }
        Insert: {
          confidence?: number | null
          description?: string | null
          detected_at?: string | null
          pattern_id?: string
          pattern_type?: string | null
          supporting_entries?: string[] | null
          user_acknowledged?: boolean | null
          user_id?: string | null
        }
        Update: {
          confidence?: number | null
          description?: string | null
          detected_at?: string | null
          pattern_id?: string
          pattern_type?: string | null
          supporting_entries?: string[] | null
          user_acknowledged?: boolean | null
          user_id?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
