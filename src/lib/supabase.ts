import { createClient } from '@supabase/supabase-js'
import { env } from './env'

export const supabase = createClient(env.VITE_SUPABASE_URL, env.VITE_SUPABASE_ANON_KEY)

export type Database = {
  public: {
    Tables: {
      projects: {
        Row: {
          id: string
          github_id: number | null
          name: string
          description: string | null
          url: string | null
          image_url: string | null
          technologies: string[] | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          github_id?: number | null
          name: string
          description?: string | null
          url?: string | null
          image_url?: string | null
          technologies?: string[] | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          github_id?: number | null
          name?: string
          description?: string | null
          url?: string | null
          image_url?: string | null
          technologies?: string[] | null
          created_at?: string
          updated_at?: string
        }
      }
      blog_posts: {
        Row: {
          id: string
          user_id: string
          title: string
          content: string
          excerpt: string | null
          published: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          content: string
          excerpt?: string | null
          published?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          content?: string
          excerpt?: string | null
          published?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      comments: {
        Row: {
          id: string
          user_id: string
          content: string
          entity_type: 'project' | 'blog_post'
          entity_id: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          content: string
          entity_type: 'project' | 'blog_post'
          entity_id: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          content?: string
          entity_type?: 'project' | 'blog_post'
          entity_id?: string
          created_at?: string
          updated_at?: string
        }
      }
      user_profiles: {
        Row: {
          id: string
          name: string
          avatar_url: string | null
          gravatar_email: string | null
          created_at: string
        }
        Insert: {
          id: string
          name: string
          avatar_url?: string | null
          gravatar_email?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          avatar_url?: string | null
          gravatar_email?: string | null
          created_at?: string
        }
      }
    }
  }
}

