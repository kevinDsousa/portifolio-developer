import Joi from 'joi'

const envSchema = Joi.object({
  VITE_SUPABASE_URL: Joi.string().uri().required(),
  VITE_SUPABASE_ANON_KEY: Joi.string().required(),
  VITE_GITHUB_USERNAME: Joi.string().default('kevinDsousa'),
  VITE_GITHUB_TOKEN: Joi.string().optional(),
}).unknown()

const { error, value } = envSchema.validate(import.meta.env)

if (error && import.meta.env.DEV) {
  console.warn(`Aviso de configuração de ambiente: ${error.message}`)
} else if (error) {
  throw new Error(`Configuração de ambiente inválida: ${error.message}`)
}

export const env = value as {
  VITE_SUPABASE_URL: string
  VITE_SUPABASE_ANON_KEY: string
  VITE_GITHUB_USERNAME: string
  VITE_GITHUB_TOKEN?: string
}

