import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { projectService } from '@/services/project.service'
import { CommentSection } from '@/components/comment/CommentSection'
import { Button } from '@/components/ui/button'
import { ArrowLeft, ExternalLink, Github } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

export function ProjectDetail() {
  const { id } = useParams<{ id: string }>()
  const [project, setProject] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return

    const loadProject = async () => {
      try {
        const data = await projectService.getById(id)
        setProject(data)
      } catch (error) {
        console.error('Error loading project:', error)
      } finally {
        setLoading(false)
      }
    }

    loadProject()
  }, [id])

  if (loading) {
    return <div className="py-8 text-center">Carregando projeto...</div>
  }

  if (!project) {
    return <div className="py-8 text-center">Projeto não encontrado</div>
  }

  return (
    <div className="space-y-8 py-8">
      <Button variant="ghost" asChild>
        <Link to="/projects">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar
        </Link>
      </Button>

      <section className="space-y-4">
        <h1 className="text-4xl font-bold">{project.name}</h1>
        {project.description && (
          <p className="text-lg text-muted-foreground">{project.description}</p>
        )}
        {project.technologies && project.technologies.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech: string) => (
              <Badge key={tech} variant="secondary">
                {tech}
              </Badge>
            ))}
          </div>
        )}
        {project.url && (
          <div>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:underline"
            >
              <Github className="h-4 w-4" />
              Ver no GitHub
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        )}
      </section>

      <CommentSection entityType="project" entityId={project.id} />
    </div>
  )
}

