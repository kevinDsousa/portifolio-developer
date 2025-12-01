import { blogRepository } from '@/repositories/blog.repository'
import type { CreateBlogPostInput, UpdateBlogPostInput } from '@/schemas/blog.schema'

export const blogService = {
  async getAll(published?: boolean) {
    return blogRepository.findAll(published)
  },

  async getById(id: string) {
    return blogRepository.findById(id)
  },

  async getByUserId(userId: string) {
    return blogRepository.findByUserId(userId)
  },

  async create(userId: string, data: CreateBlogPostInput) {
    return blogRepository.create({
      ...data,
      user_id: userId,
    })
  },

  async update(id: string, userId: string, data: UpdateBlogPostInput) {
    const post = await blogRepository.findById(id)
    
    if (post.user_id !== userId) {
      throw new Error('Você não tem permissão para editar este post')
    }

    return blogRepository.update(id, data)
  },

  async delete(id: string, userId: string) {
    const post = await blogRepository.findById(id)
    
    if (post.user_id !== userId) {
      throw new Error('Você não tem permissão para deletar este post')
    }

    return blogRepository.delete(id)
  },
}

