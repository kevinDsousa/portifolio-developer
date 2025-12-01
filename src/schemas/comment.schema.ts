import { z } from 'zod'

export const createCommentSchema = z.object({
  content: z.string().min(1, 'Comentário não pode estar vazio'),
  entity_type: z.enum(['project', 'blog_post']),
  entity_id: z.string().min(1, 'ID é obrigatório'),
})

export const updateCommentSchema = z.object({
  content: z.string().min(1, 'Comentário não pode estar vazio'),
})

export type CreateCommentInput = z.infer<typeof createCommentSchema>
export type UpdateCommentInput = z.infer<typeof updateCommentSchema>

