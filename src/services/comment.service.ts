import { commentRepository } from '@/repositories/comment.repository'
import type { CreateCommentInput, UpdateCommentInput } from '@/schemas/comment.schema'

export const commentService = {
  async getByEntity(entityType: 'project' | 'blog_post', entityId: string) {
    return commentRepository.findByEntity(entityType, entityId)
  },

  async getById(id: string) {
    return commentRepository.findById(id)
  },

  async create(userId: string, data: CreateCommentInput) {
    return commentRepository.create({
      ...data,
      user_id: userId,
    })
  },

  async update(id: string, userId: string, data: UpdateCommentInput) {
    const comment = await commentRepository.findById(id)
    
    if (comment.user_id !== userId) {
      throw new Error('Você não tem permissão para editar este comentário')
    }

    return commentRepository.update(id, data)
  },

  async delete(id: string, userId: string) {
    const comment = await commentRepository.findById(id)
    
    if (comment.user_id !== userId) {
      throw new Error('Você não tem permissão para deletar este comentário')
    }

    return commentRepository.delete(id)
  },
}

