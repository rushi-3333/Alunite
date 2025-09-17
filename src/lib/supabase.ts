import { createClient } from '@supabase/supabase-js'

// Try environment variables first, fallback to manual configuration if needed
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'YOUR_SUPABASE_URL_HERE'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY_HERE'

// Debug logging to help identify the issue
console.log('Supabase URL:', supabaseUrl ? 'Found' : 'Missing')
console.log('Supabase Anon Key:', supabaseAnonKey ? 'Found' : 'Missing')

if (!supabaseUrl || supabaseUrl === 'YOUR_SUPABASE_URL_HERE') {
  console.error('❌ Supabase URL not configured. Please check your Lovable-Supabase integration or add credentials manually.')
}

if (!supabaseAnonKey || supabaseAnonKey === 'YOUR_SUPABASE_ANON_KEY_HERE') {
  console.error('❌ Supabase Anon Key not configured. Please check your Lovable-Supabase integration or add credentials manually.')
}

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