import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { createBlogPostSchema, type CreateBlogPostInput } from '@/schemas/blog.schema'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface BlogPostFormProps {
  onSubmit: (data: CreateBlogPostInput) => Promise<void>
  initialData?: Partial<CreateBlogPostInput>
}

export function BlogPostForm({ onSubmit, initialData }: BlogPostFormProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CreateBlogPostInput>({
    resolver: zodResolver(createBlogPostSchema),
    defaultValues: initialData,
  })

  const onFormSubmit = async (data: CreateBlogPostInput) => {
    setError(null)
    setLoading(true)

    try {
      await onSubmit(data)
      reset()
    } catch (err: any) {
      setError(err.message || 'Ocorreu um erro ao salvar o post')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{initialData ? 'Editar Post' : 'Novo Post'}</CardTitle>
        <CardDescription>
          Compartilhe sua trajetória e experiências
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Título</Label>
            <Input
              id="title"
              placeholder="Título do post"
              {...register('title')}
            />
            {errors.title && (
              <p className="text-sm text-destructive">
                {errors.title.message as string}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="excerpt">Resumo (opcional)</Label>
            <Input
              id="excerpt"
              placeholder="Breve resumo do post"
              {...register('excerpt')}
            />
            {errors.excerpt && (
              <p className="text-sm text-destructive">
                {errors.excerpt.message as string}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="content">Conteúdo</Label>
            <Textarea
              id="content"
              placeholder="Escreva seu post aqui..."
              rows={10}
              {...register('content')}
            />
            {errors.content && (
              <p className="text-sm text-destructive">
                {errors.content.message as string}
              </p>
            )}
          </div>
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="published"
              {...register('published')}
              className="h-4 w-4 rounded border-gray-300"
            />
            <Label htmlFor="published" className="cursor-pointer">
              Publicar imediatamente
            </Label>
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <Button type="submit" disabled={loading}>
            {loading ? 'Salvando...' : 'Salvar Post'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

