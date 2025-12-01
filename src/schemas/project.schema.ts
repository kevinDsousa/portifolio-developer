import { z } from 'zod'

export const createProjectSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
  description: z.string().nullable().optional(),
  url: z.string().url('URL inválida').nullable().optional(),
  image_url: z.string().url('URL da imagem inválida').nullable().optional(),
  technologies: z.array(z.string()).optional(),
  github_id: z.number().nullable().optional(),
})

export const updateProjectSchema = createProjectSchema.partial()

export type CreateProjectInput = z.infer<typeof createProjectSchema>
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>

