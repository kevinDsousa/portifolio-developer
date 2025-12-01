import { z } from 'zod'

export const createBlogPostSchema = z.object({
  title: z.string().min(1, 'Título é obrigatório'),
  content: z.string().min(1, 'Conteúdo é obrigatório'),
  excerpt: z.string().nullable().optional(),
  published: z.boolean().default(false),
})

export const updateBlogPostSchema = createBlogPostSchema.partial()

export type CreateBlogPostInput = z.infer<typeof createBlogPostSchema>
export type UpdateBlogPostInput = z.infer<typeof updateBlogPostSchema>

