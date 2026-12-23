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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      auth_rate_limits: {
        Row: {
          blocked_until: string | null
          count: number
          key: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          blocked_until?: string | null
          count?: number
          key: string
          window_start?: string
        }
        Update: {
          blocked_until?: string | null
          count?: number
          key?: string
          window_start?: string
        }
        Relationships: []
      }
      banners: {
        Row: {
          active: boolean
          created_at: string
          id: string
          image_url: string
          link_url: string | null
          sort_order: number
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          image_url: string
          link_url?: string | null
          sort_order?: number
          title?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          image_url?: string
          link_url?: string | null
          sort_order?: number
          title?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      bot_publish_tokens: {
        Row: {
          active: boolean
          created_at: string
          id: string
          name: string
          token_hash: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          name: string
          token_hash: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          name?: string
          token_hash?: string
          updated_at?: string
        }
        Relationships: []
      }
      cash_delivery_locations: {
        Row: {
          active: boolean
          created_at: string
          id: string
          municipality: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          municipality: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          municipality?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      flights: {
        Row: {
          active: boolean
          created_at: string
          destination: string
          id: string
          notes: string | null
          origin_city: string
          price_usd: number
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          destination?: string
          id?: string
          notes?: string | null
          origin_city: string
          price_usd?: number
          sort_order?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          destination?: string
          id?: string
          notes?: string | null
          origin_city?: string
          price_usd?: number
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      food_items: {
        Row: {
          available: boolean
          category: string
          created_at: string
          description: string | null
          id: string
          image_url: string | null
          price_brl: number
          restaurant_id: string
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          available?: boolean
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          price_brl: number
          restaurant_id: string
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          available?: boolean
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          price_brl?: number
          restaurant_id?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "food_items_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      food_orders: {
        Row: {
          br_state: string
          city: string
          created_at: string
          customer_address: string
          customer_name: string
          customer_phone: string
          id: string
          items: NonNullable<Json>
          notes: string | null
          order_no: number
          restaurant_id: string
          restaurant_name: string
          status: Database["public"]["Enums"]["recarga_status"]
          total_brl: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          br_state: string
          city: string
          created_at?: string
          customer_address: string
          customer_name: string
          customer_phone: string
          id?: string
          items?: NonNullable<Json>
          notes?: string | null
          order_no?: number
          restaurant_id: string
          restaurant_name: string
          status?: Database["public"]["Enums"]["recarga_status"]
          total_brl: number
          updated_at?: string
          user_id: string
        }
        Update: {
          br_state?: string
          city?: string
          created_at?: string
          customer_address?: string
          customer_name?: string
          customer_phone?: string
          id?: string
          items?: NonNullable<Json>
          notes?: string | null
          order_no?: number
          restaurant_id?: string
          restaurant_name?: string
          status?: Database["public"]["Enums"]["recarga_status"]
          total_brl?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "food_orders_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      login_aliases: {
        Row: {
          alias: string
          auth_email: string
          created_at: string
          id: string
          kind: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          alias: string
          auth_email: string
          created_at?: string
          id?: string
          kind: string
          user_id: string
        }
        Update: {
          alias?: string
          auth_email?: string
          created_at?: string
          id?: string
          kind?: string
          user_id?: string
        }
        Relationships: []
      }
      mercadopago_payments: {
        Row: {
          amount: number
          checkout_url: string | null
          created_at: string
          currency: string
          id: string
          internal_status: string
          mp_payment_id: string | null
          mp_status: string | null
          order_id: string | null
          preference_id: string | null
          qr_code: string | null
          tracking_id: string
          transaction_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          checkout_url?: string | null
          created_at?: string
          currency?: string
          id?: string
          internal_status?: string
          mp_payment_id?: string | null
          mp_status?: string | null
          order_id?: string | null
          preference_id?: string | null
          qr_code?: string | null
          tracking_id: string
          transaction_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          checkout_url?: string | null
          created_at?: string
          currency?: string
          id?: string
          internal_status?: string
          mp_payment_id?: string | null
          mp_status?: string | null
          order_id?: string | null
          preference_id?: string | null
          qr_code?: string | null
          tracking_id?: string
          transaction_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mercadopago_payments_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      migrant_resources: {
        Row: {
          active: boolean
          address: string | null
          city: string | null
          created_at: string
          description: string | null
          id: string
          kind: string
          phone: string | null
          sort_order: number
          state_code: string | null
          title: string
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          address?: string | null
          city?: string | null
          created_at?: string
          description?: string | null
          id?: string
          kind?: string
          phone?: string | null
          sort_order?: number
          state_code?: string | null
          title: string
          updated_at?: string
          url?: string | null
        }
        Update: {
          active?: boolean
          address?: string | null
          city?: string | null
          created_at?: string
          description?: string | null
          id?: string
          kind?: string
          phone?: string | null
          sort_order?: number
          state_code?: string | null
          title?: string
          updated_at?: string
          url?: string | null
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          id: string
          push_sent: boolean
          read: boolean
          title: string
          tx_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          push_sent?: boolean
          read?: boolean
          title: string
          tx_id?: string | null
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          push_sent?: boolean
          read?: boolean
          title?: string
          tx_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_tx_id_fkey"
            columns: ["tx_id"]
            isOneToOne: false
            referencedRelation: "transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      organizer_permissions: {
        Row: {
          created_at: string
          permission: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          permission: string
          user_id: string
        }
        Update: {
          created_at?: string
          permission?: string
          user_id?: string
        }
        Relationships: []
      }
      payment_methods: {
        Row: {
          active: boolean
          created_at: string
          id: string
          instructions: string
          label: string
          origin_country: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          instructions: string
          label: string
          origin_country: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          instructions?: string
          label?: string
          origin_country?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          balance_brl: number
          country: string
          cpf: string | null
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          phone: string | null
          preferred_language: string
          province: string | null
          updated_at: string
          username: string | null
          verified: boolean
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          balance_brl?: number
          country?: string
          cpf?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
          phone?: string | null
          preferred_language?: string
          province?: string | null
          updated_at?: string
          username?: string | null
          verified?: boolean
        }
        Update: {
          avatar_url?: string | null
          balance_brl?: number
          country?: string
          cpf?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          phone?: string | null
          preferred_language?: string
          province?: string | null
          updated_at?: string
          username?: string | null
          verified?: boolean
        }
        Relationships: []
      }
      promos: {
        Row: {
          active: boolean
          bonus_label: string | null
          created_at: string
          description: string | null
          ends_at: string | null
          id: string
          image_url: string | null
          price_brl: number
          starts_at: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          bonus_label?: string | null
          created_at?: string
          description?: string | null
          ends_at?: string | null
          id?: string
          image_url?: string | null
          price_brl: number
          starts_at?: string | null
          title: string
        }
        Update: {
          active?: boolean
          bonus_label?: string | null
          created_at?: string
          description?: string | null
          ends_at?: string | null
          id?: string
          image_url?: string | null
          price_brl?: number
          starts_at?: string | null
          title?: string
        }
        Relationships: []
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          endpoint: string
          id: string
          p256dh: string
          updated_at: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth: string
          created_at?: string
          endpoint: string
          id?: string
          p256dh: string
          updated_at?: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          auth?: string
          created_at?: string
          endpoint?: string
          id?: string
          p256dh?: string
          updated_at?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      rates: {
        Row: {
          active: boolean
          dest_currency: string
          id: string
          max_amount: number | null
          method_category: string
          min_amount: number
          origin_country: string
          origin_currency: string
          rate: number
          time_max_minutes: number
          time_min_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          dest_currency: string
          id?: string
          max_amount?: number | null
          method_category: string
          min_amount?: number
          origin_country: string
          origin_currency: string
          rate: number
          time_max_minutes?: number
          time_min_minutes?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          dest_currency?: string
          id?: string
          max_amount?: number | null
          method_category?: string
          min_amount?: number
          origin_country?: string
          origin_currency?: string
          rate?: number
          time_max_minutes?: number
          time_min_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      recargas_config: {
        Row: {
          active: boolean
          api_base_url: string | null
          api_key_name: string | null
          created_at: string
          id: string
          notes: string | null
          provider: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          api_base_url?: string | null
          api_key_name?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          provider?: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          api_base_url?: string | null
          api_key_name?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          provider?: string
          updated_at?: string
        }
        Relationships: []
      }
      recargas_requests: {
        Row: {
          assigned_to: string | null
          created_at: string
          id: string
          notes: string | null
          order_no: number
          phone: string
          price_brl: number
          promo_id: string | null
          promo_title: string
          provider_ref: string | null
          status: Database["public"]["Enums"]["recarga_status"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          order_no?: number
          phone: string
          price_brl: number
          promo_id?: string | null
          promo_title: string
          provider_ref?: string | null
          status?: Database["public"]["Enums"]["recarga_status"]
          updated_at?: string
          user_id: string
        }
        Update: {
          assigned_to?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          order_no?: number
          phone?: string
          price_brl?: number
          promo_id?: string | null
          promo_title?: string
          provider_ref?: string | null
          status?: Database["public"]["Enums"]["recarga_status"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "recargas_requests_promo_id_fkey"
            columns: ["promo_id"]
            isOneToOne: false
            referencedRelation: "promos"
            referencedColumns: ["id"]
          },
        ]
      }
      recipients: {
        Row: {
          account_details: string | null
          address: string | null
          country: string
          created_at: string
          delivery_location: string | null
          delivery_method: string
          full_name: string
          id: string
          phone: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_details?: string | null
          address?: string | null
          country: string
          created_at?: string
          delivery_location?: string | null
          delivery_method: string
          full_name: string
          id?: string
          phone: string
          user_id: string
        }
        Update: {
          account_details?: string | null
          address?: string | null
          country?: string
          created_at?: string
          delivery_location?: string | null
          delivery_method?: string
          full_name?: string
          id?: string
          phone?: string
          user_id?: string
        }
        Relationships: []
      }
      restaurants: {
        Row: {
          active: boolean
          approved: boolean
          br_state: string
          city: string
          created_at: string
          delivery_notes: string | null
          description: string | null
          id: string
          image_url: string | null
          name: string
          neighborhood: string | null
          owner_id: string
          phone: string | null
          updated_at: string
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          approved?: boolean
          br_state: string
          city: string
          created_at?: string
          delivery_notes?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          name: string
          neighborhood?: string | null
          owner_id: string
          phone?: string | null
          updated_at?: string
          whatsapp?: string | null
        }
        Update: {
          active?: boolean
          approved?: boolean
          br_state?: string
          city?: string
          created_at?: string
          delivery_notes?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          name?: string
          neighborhood?: string | null
          owner_id?: string
          phone?: string | null
          updated_at?: string
          whatsapp?: string | null
        }
        Relationships: []
      }
      store_orders: {
        Row: {
          assigned_to: string | null
          created_at: string
          id: string
          items: NonNullable<Json>
          notes: string | null
          order_no: number
          recipient_address: string
          recipient_id_card: string
          recipient_name: string
          recipient_phone: string
          status: Database["public"]["Enums"]["recarga_status"]
          total_brl: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          created_at?: string
          id?: string
          items?: NonNullable<Json>
          notes?: string | null
          order_no?: number
          recipient_address: string
          recipient_id_card: string
          recipient_name: string
          recipient_phone: string
          status?: Database["public"]["Enums"]["recarga_status"]
          total_brl?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          assigned_to?: string | null
          created_at?: string
          id?: string
          items?: NonNullable<Json>
          notes?: string | null
          order_no?: number
          recipient_address?: string
          recipient_id_card?: string
          recipient_name?: string
          recipient_phone?: string
          status?: Database["public"]["Enums"]["recarga_status"]
          total_brl?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      store_products: {
        Row: {
          active: boolean
          category: string
          created_at: string
          description: string | null
          id: string
          images: string[]
          price_brl: number
          province: string | null
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          images?: string[]
          price_brl?: number
          province?: string | null
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          images?: string[]
          price_brl?: number
          province?: string | null
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      transaction_audit_log: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          details: NonNullable<Json>
          from_status: string | null
          id: string
          to_status: string | null
          transaction_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          from_status?: string | null
          id?: string
          to_status?: string | null
          transaction_id: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          from_status?: string | null
          id?: string
          to_status?: string | null
          transaction_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "transaction_audit_log_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      transactions: {
        Row: {
          amount_brl: number
          amount_dest: number
          assigned_to: string | null
          created_at: string
          delivery_location: string | null
          delivery_method: string
          dest_currency: string
          destination_country: string
          exchange_rate: number
          fee_brl: number
          id: string
          method_category: string
          notes: string | null
          order_no: number
          origin_country: string
          origin_currency: string
          paid_at: string | null
          payment_confirmed_at: string | null
          payment_confirmed_by: string | null
          payment_method: string
          payment_rejected_at: string | null
          payment_rejection_reason: string | null
          payment_reported_at: string | null
          pix_code: string | null
          recipient_card: string | null
          recipient_name: string
          recipient_phone: string
          status: Database["public"]["Enums"]["tx_status"]
          total_brl: number
          tracking_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_brl: number
          amount_dest: number
          assigned_to?: string | null
          created_at?: string
          delivery_location?: string | null
          delivery_method: string
          dest_currency: string
          destination_country: string
          exchange_rate: number
          fee_brl?: number
          id?: string
          method_category?: string
          notes?: string | null
          order_no?: number
          origin_country?: string
          origin_currency?: string
          paid_at?: string | null
          payment_confirmed_at?: string | null
          payment_confirmed_by?: string | null
          payment_method: string
          payment_rejected_at?: string | null
          payment_rejection_reason?: string | null
          payment_reported_at?: string | null
          pix_code?: string | null
          recipient_card?: string | null
          recipient_name: string
          recipient_phone: string
          status?: Database["public"]["Enums"]["tx_status"]
          total_brl: number
          tracking_id: string
          user_id: string
        }
        Update: {
          amount_brl?: number
          amount_dest?: number
          assigned_to?: string | null
          created_at?: string
          delivery_location?: string | null
          delivery_method?: string
          dest_currency?: string
          destination_country?: string
          exchange_rate?: number
          fee_brl?: number
          id?: string
          method_category?: string
          notes?: string | null
          order_no?: number
          origin_country?: string
          origin_currency?: string
          paid_at?: string | null
          payment_confirmed_at?: string | null
          payment_confirmed_by?: string | null
          payment_method?: string
          payment_rejected_at?: string | null
          payment_rejection_reason?: string | null
          payment_reported_at?: string | null
          pix_code?: string | null
          recipient_card?: string | null
          recipient_name?: string
          recipient_phone?: string
          status?: Database["public"]["Enums"]["tx_status"]
          total_brl?: number
          tracking_id?: string
          user_id?: string
        }
        Relationships: []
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
      verification_codes: {
        Row: {
          code: string
          created_at: string
          email: string
          expires_at: string
          id: string
          type: string
          user_id: string
          verified: boolean
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          email: string
          expires_at: string
          id?: string
          type?: string
          user_id: string
          verified?: boolean
        }
        Update: {
          code?: string
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          type?: string
          user_id?: string
          verified?: boolean
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      consume_rate_limit: {
        Args: {
          _block_seconds: number
          _key: string
          _limit: number
          _window_seconds: number
        }
        Returns: boolean
      }
      has_organizer_permission: {
        Args: { _permission: string; _user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      reset_rate_limit: { Args: { _key: string }; Returns: undefined }
      transition_transaction_workflow: {
        Args: {
          _action: string
          _assigned_to?: string
          _reason?: string
          _transaction_id: string
        }
        Returns: Database["public"]["Enums"]["tx_status"]
      }
    }
    Enums: {
      app_role: "admin" | "user" | "organizador" | "restaurante"
      recarga_status: "pending" | "processing" | "completed" | "rejected"
      tx_status:
        | "pending"
        | "processing"
        | "completed"
        | "rejected"
        | "pending_payment"
        | "payment_reported"
        | "payment_confirmed"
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
      app_role: ["admin", "user", "organizador", "restaurante"],
      recarga_status: ["pending", "processing", "completed", "rejected"],
      tx_status: [
        "pending",
        "processing",
        "completed",
        "rejected",
        "pending_payment",
        "payment_reported",
        "payment_confirmed",
      ],
    },
  },
} as const
