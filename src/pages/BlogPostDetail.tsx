import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { blogService } from '@/services/blog.service'
import { CommentSection } from '@/components/comment/CommentSection'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export function BlogPostDetail() {
  const { id } = useParams<{ id: string }>()
  const [post, setPost] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return

    const loadPost = async () => {
      try {
        const data = await blogService.getById(id)
        setPost(data)
      } catch (error) {
        console.error('Error loading post:', error)
      } finally {
        setLoading(false)
      }
    }

    loadPost()
  }, [id])

  if (loading) {
    return <div className="py-8 text-center">Carregando post...</div>
  }

  if (!post) {
    return <div className="py-8 text-center">Post não encontrado</div>
  }

  const formattedDate = format(new Date(post.created_at), "d 'de' MMMM 'de' yyyy", {
    locale: ptBR,
  })

  return (
    <div className="space-y-8 py-8">
      <Button variant="ghost" asChild>
        <Link to="/blog">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar
        </Link>
      </Button>

      <article className="space-y-6">
        <header className="space-y-4">
          <h1 className="text-4xl font-bold">{post.title}</h1>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <time>{formattedDate}</time>
          </div>
        </header>

        <div className="prose prose-slate dark:prose-invert max-w-none whitespace-pre-wrap break-words">
          {post.content}
        </div>
      </article>

      <CommentSection entityType="blog_post" entityId={post.id} />
    </div>
  )
}

