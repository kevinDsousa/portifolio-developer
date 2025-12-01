import { projectRepository } from '@/repositories/project.repository'
import { githubService } from './github.service'
import type { CreateProjectInput, UpdateProjectInput } from '@/schemas/project.schema'

export const projectService = {
  async getAll() {
    const [supabaseProjects, githubRepos] = await Promise.all([
      projectRepository.findAll(),
      githubService.getRepositories(),
    ])

    const githubProjects = githubRepos
      .filter((repo) => repo.source === 'github')
      .map((repo) => ({
        id: `github-${repo.id}`,
        github_id: repo.id,
        name: repo.name,
        description: repo.description,
        url: repo.html_url,
        image_url: null,
        technologies: repo.topics.length > 0 ? repo.topics : repo.language ? [repo.language] : [],
        created_at: repo.created_at,
        updated_at: repo.updated_at,
      }))

    return [...supabaseProjects, ...githubProjects]
  },

  async getById(id: string) {
    if (id.startsWith('github-')) {
      try {
        const githubId = parseInt(id.replace('github-', ''))
        const repos = await githubService.getRepositories()
        const repo = repos.find((r) => r.id === githubId)
        
        if (!repo) throw new Error('Projeto não encontrado')
        
        return {
          id: `github-${repo.id}`,
          github_id: repo.id,
          name: repo.name,
          description: repo.description,
          url: repo.html_url,
          image_url: null,
          technologies: repo.topics.length > 0 ? repo.topics : repo.language ? [repo.language] : [],
          created_at: repo.created_at,
          updated_at: repo.updated_at,
        }
      } catch (error) {
        console.error('Error loading GitHub project:', error)
        throw error
      }
    }

    return projectRepository.findById(id)
  },

  async create(data: CreateProjectInput) {
    return projectRepository.create(data)
  },

  async update(id: string, data: UpdateProjectInput) {
    return projectRepository.update(id, data)
  },

  async delete(id: string) {
    if (id.startsWith('github-')) {
      throw new Error('Não é possível deletar projetos do GitHub')
    }
    return projectRepository.delete(id)
  },
}

