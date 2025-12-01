import { useEffect, useState } from 'react'
import { CommentForm } from './CommentForm'
import { CommentItem } from './CommentItem'
import { commentService } from '@/services/comment.service'
import { useAuthContext } from '@/contexts/AuthContext'
import type { CreateCommentInput } from '@/schemas/comment.schema'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface CommentSectionProps {
  entityType: 'project' | 'blog_post'
  entityId: string
}

export function CommentSection({ entityType, entityId }: CommentSectionProps) {
  const { user } = useAuthContext()
  const [comments, setComments] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const loadComments = async () => {
    try {
      const data = await commentService.getByEntity(entityType, entityId)
      setComments(data)
    } catch (error) {
      console.error('Error loading comments:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadComments()
  }, [entityType, entityId])

  const handleSubmit = async (data: CreateCommentInput) => {
    if (!user) return
    await commentService.create(user.id, data)
    await loadComments()
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Comentários</CardTitle>
        <CardDescription>
          {comments.length === 0
            ? 'Seja o primeiro a comentar'
            : `${comments.length} comentário${comments.length > 1 ? 's' : ''}`}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <CommentForm
          entityType={entityType}
          entityId={entityId}
          onSubmit={handleSubmit}
        />
        {loading ? (
          <p className="text-sm text-muted-foreground">Carregando comentários...</p>
        ) : comments.length === 0 ? (
          <p className="text-sm text-muted-foreground">Nenhum comentário ainda</p>
        ) : (
          <div className="space-y-4">
            {comments.map((comment) => (
              <CommentItem key={comment.id} comment={comment} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

