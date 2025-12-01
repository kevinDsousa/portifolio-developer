import { supabase } from '@/lib/supabase'
import type { Database } from '@/lib/supabase'

type Comment = Database['public']['Tables']['comments']['Row']
type CommentInsert = Database['public']['Tables']['comments']['Insert']
type CommentUpdate = Database['public']['Tables']['comments']['Update']

export const commentRepository = {
  async findByEntity(entityType: 'project' | 'blog_post', entityId: string) {
    const { data, error } = await supabase
      .from('comments')
      .select('*')
      .eq('entity_type', entityType)
      .eq('entity_id', entityId)
      .order('created_at', { ascending: true })

    if (error) throw error
    return data as Comment[]
  },

  async findById(id: string) {
    const { data, error } = await supabase
      .from('comments')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    return data as Comment
  },

  async create(comment: CommentInsert) {
    const { data, error } = await supabase
      .from('comments')
      .insert(comment)
      .select()
      .single()

    if (error) throw error
    return data as Comment
  },

  async update(id: string, comment: CommentUpdate) {
    const { data, error } = await supabase
      .from('comments')
      .update({ ...comment, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data as Comment
  },

  async delete(id: string) {
    const { error } = await supabase
      .from('comments')
      .delete()
      .eq('id', id)

    if (error) throw error
  },
}

