import { supabase } from '@/lib/supabase'
import type { Database } from '@/lib/supabase'

type UserProfile = Database['public']['Tables']['user_profiles']['Row']
type UserProfileInsert = Database['public']['Tables']['user_profiles']['Insert']
type UserProfileUpdate = Database['public']['Tables']['user_profiles']['Update']

export const userRepository = {
  async findById(id: string) {
    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    return data as UserProfile
  },

  async create(profile: UserProfileInsert) {
    const { data, error } = await supabase
      .from('user_profiles')
      .insert(profile)
      .select()
      .single()

    if (error) throw error
    return data as UserProfile
  },

  async update(id: string, profile: UserProfileUpdate) {
    const { data, error } = await supabase
      .from('user_profiles')
      .update(profile)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data as UserProfile
  },
}

