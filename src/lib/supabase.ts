import { createClient } from '@supabase/supabase-js'

// Use the correct Supabase credentials for this project
const supabaseUrl = 'https://ibuhjucrheooozzwtlkx.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlidWhqdWNyaGVvb296end0bGt4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgwMzM1MDUsImV4cCI6MjA3MzYwOTUwNX0.vGyIwjoMUzxRXSrMzZPsVz684-44ga5ULzJy8C7JU3E'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          first_name: string | null
          last_name: string | null
          role: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          first_name?: string | null
          last_name?: string | null
          role?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          first_name?: string | null
          last_name?: string | null
          role?: string | null
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}