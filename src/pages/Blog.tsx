import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BlogPostCard } from '@/components/blog/BlogPostCard'
import { BlogPostForm } from '@/components/blog/BlogPostForm'
import { blogService } from '@/services/blog.service'
import { useAuthContext } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { LoginDialog } from '@/components/auth/LoginDialog'

export function Blog() {
  const { user } = useAuthContext()
  const [posts, setPosts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const data = await blogService.getAll(true)
        setPosts(data)
      } catch (error) {
        console.error('Error loading posts:', error)
      } finally {
        setLoading(false)
      }
    }

    loadPosts()
  }, [])

  const handleCreatePost = async (data: any) => {
    if (!user) return

    await blogService.create(user.id, data)
    const updatedPosts = await blogService.getAll(true)
    setPosts(updatedPosts)
    setShowForm(false)
  }

  return (
    <div className="space-y-8 py-8">
      <section className="flex items-center justify-between">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold">Blog</h1>
          <p className="text-lg text-muted-foreground">
            Compartilhando experiências e aprendizados
          </p>
        </div>
        {user ? (
          <Button onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Cancelar' : 'Novo Post'}
          </Button>
        ) : (
          <LoginDialog>
            <Button>Fazer Login para Escrever</Button>
          </LoginDialog>
        )}
      </section>

      {user && showForm && (
        <section>
          <BlogPostForm onSubmit={handleCreatePost} />
        </section>
      )}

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
    </div>
  )
}

