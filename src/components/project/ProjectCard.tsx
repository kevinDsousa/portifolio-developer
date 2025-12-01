import { Link } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { MagicCard } from '@/components/magic/magic-card'
import { Badge } from '@/components/ui/badge'
import { ExternalLink, Github } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ProjectCardProps {
  id: string
  name: string
  description: string | null
  url: string | null
  technologies?: string[] | null
  className?: string
}

export function ProjectCard({
  id,
  name,
  description,
  url,
  technologies,
  className,
}: ProjectCardProps) {
  return (
    <Link to={`/projects/${id}`} className={cn('block', className)}>
      <MagicCard className="h-full">
        <Card className="h-full border-0">
          <CardHeader>
            <CardTitle className="line-clamp-1">{name}</CardTitle>
            {description && (
              <CardDescription className="line-clamp-2">
                {description}
              </CardDescription>
            )}
          </CardHeader>
          <CardContent>
            {technologies && technologies.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {technologies.slice(0, 5).map((tech) => (
                  <Badge key={tech} variant="secondary" className="text-xs">
                    {tech}
                  </Badge>
                ))}
                {technologies.length > 5 && (
                  <Badge variant="secondary" className="text-xs">
                    +{technologies.length - 5}
                  </Badge>
                )}
              </div>
            )}
          </CardContent>
          <CardFooter className="flex justify-between">
            {url && (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
              >
                <Github className="h-4 w-4" />
                Ver no GitHub
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </CardFooter>
        </Card>
      </MagicCard>
    </Link>
  )
}

