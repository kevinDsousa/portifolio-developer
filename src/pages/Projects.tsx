import { useEffect, useState } from 'react'
import { ProjectGrid } from '@/components/project/ProjectGrid'
import { projectService } from '@/services/project.service'

export function Projects() {
  const [projects, setProjects] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const data = await projectService.getAll()
        setProjects(data)
      } catch (error) {
        console.error('Error loading projects:', error)
      } finally {
        setLoading(false)
      }
    }

    loadProjects()
  }, [])

  return (
    <div className="space-y-8 py-8">
      <section className="space-y-4">
        <h1 className="text-4xl font-bold">Projetos</h1>
        <p className="text-lg text-muted-foreground">
          Explore meus projetos e repositórios do GitHub
        </p>
      </section>

      {loading ? (
        <p className="text-center text-muted-foreground">Carregando projetos...</p>
      ) : (
        <ProjectGrid projects={projects} />
      )}
    </div>
  )
}

