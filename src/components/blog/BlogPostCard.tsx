import { Link } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { cn } from '@/lib/utils'

interface BlogPostCardProps {
  id: string
  title: string
  excerpt: string | null
  createdAt: string
  className?: string
}

export function BlogPostCard({
  id,
  title,
  excerpt,
  createdAt,
  className,
}: BlogPostCardProps) {
  const formattedDate = format(new Date(createdAt), "d 'de' MMMM 'de' yyyy", {
    locale: ptBR,
  })

  return (
    <Link to={`/blog/${id}`} className={cn('block', className)}>
      <Card className="h-full transition-all hover:shadow-lg">
        <CardHeader>
          <CardTitle className="line-clamp-2">{title}</CardTitle>
          {excerpt && (
            <CardDescription className="line-clamp-3">{excerpt}</CardDescription>
          )}
        </CardHeader>
        <CardFooter>
          <time className="text-sm text-muted-foreground">{formattedDate}</time>
        </CardFooter>
      </Card>
    </Link>
  )
}

