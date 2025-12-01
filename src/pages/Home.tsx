import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ProjectGrid } from '@/components/project/ProjectGrid'
import { BlogPostCard } from '@/components/blog/BlogPostCard'
import { projectService } from '@/services/project.service'
import { blogService } from '@/services/blog.service'
import { Button } from '@/components/ui/button'

export function Home() {
  const [projects, setProjects] = useState<any[]>([])
  const [posts, setPosts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        const [projectsData, postsData] = await Promise.all([
          projectService.getAll(),
          blogService.getAll(true),
        ])
        setProjects(projectsData.slice(0, 6))
        setPosts(postsData.slice(0, 3))
      } catch (error) {
        console.error('Error loading data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  return (
    <div className="space-y-16 py-8">
      <section className="space-y-4 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Desenvolvedor Full Stack
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Transformando ideias em soluções digitais através de código limpo e
          tecnologias modernas
        </p>
      </section>

      <section>
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl font-bold">Projetos em Destaque</h2>
          <Button variant="outline" asChild>
            <Link to="/projects">Ver todos</Link>
          </Button>
        </div>
        {loading ? (
          <p className="text-center text-muted-foreground">Carregando projetos...</p>
        ) : (
          <ProjectGrid projects={projects} />
        )}
      </section>

      <section>
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl font-bold">Últimas Postagens</h2>
          <Button variant="outline" asChild>
            <Link to="/blog">Ver todas</Link>
          </Button>
        </div>
        {loading ? (
          <p className="text-center text-muted-foreground">Carregando posts...</p>
        ) : posts.length === 0 ? (
          <p className="text-center text-muted-foreground">Nenhum post ainda</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogPostCard
                key={post.id}
                id={post.id}
                title={post.title}
                excerpt={post.excerpt}
                createdAt={post.created_at}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

