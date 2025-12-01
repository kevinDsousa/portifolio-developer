import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { createCommentSchema, type CreateCommentInput } from '@/schemas/comment.schema'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { useAuthContext } from '@/contexts/AuthContext'
import { LoginDialog } from '@/components/auth/LoginDialog'

interface CommentFormProps {
  entityType: 'project' | 'blog_post'
  entityId: string
  onSubmit: (data: CreateCommentInput) => Promise<void>
}

export function CommentForm({ entityType, entityId, onSubmit }: CommentFormProps) {
  const { user } = useAuthContext()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CreateCommentInput>({
    resolver: zodResolver(createCommentSchema),
    defaultValues: {
      entity_type: entityType,
      entity_id: entityId,
      content: '',
    },
  })

  const onFormSubmit = async (data: CreateCommentInput) => {
    if (!user) return

    setError(null)
    setLoading(true)

    try {
      await onSubmit({
        ...data,
        entity_type: entityType,
        entity_id: entityId,
      })
      reset()
    } catch (err: any) {
      setError(err.message || 'Ocorreu um erro ao enviar o comentário')
    } finally {
      setLoading(false)
    }
  }

  if (!user) {
    return (
      <div className="rounded-lg border p-4 text-center">
        <p className="mb-4 text-sm text-muted-foreground">
          Faça login para comentar
        </p>
        <LoginDialog>
          <Button>Fazer Login</Button>
        </LoginDialog>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="content">Seu comentário</Label>
        <Textarea
          id="content"
          placeholder="Escreva seu comentário aqui..."
          rows={4}
          {...register('content')}
        />
        {errors.content && (
          <p className="text-sm text-destructive">
            {errors.content.message as string}
          </p>
        )}
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <Button type="submit" disabled={loading}>
        {loading ? 'Enviando...' : 'Enviar Comentário'}
      </Button>
    </form>
  )
}

