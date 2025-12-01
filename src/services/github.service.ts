import { fetchGitHubRepositories, type GitHubRepository } from '@/api/github/repositories'
import { projectRepository } from '@/repositories/project.repository'

export interface ProjectWithSource extends GitHubRepository {
  source: 'github' | 'supabase'
  supabaseId?: string
}

export const githubService = {
  async getRepositories(): Promise<ProjectWithSource[]> {
    const repos = await fetchGitHubRepositories()
    
    const projectsWithSource: ProjectWithSource[] = await Promise.all(
      repos.map(async (repo) => {
        const existingProject = await projectRepository.findByGithubId(repo.id)
        
        return {
          ...repo,
          source: existingProject ? 'supabase' : 'github',
          supabaseId: existingProject?.id,
        }
      })
    )

    return projectsWithSource
  },

  async syncRepositoryToSupabase(repo: GitHubRepository) {
    try {
      const existing = await projectRepository.findByGithubId(repo.id)
      
      if (existing) {
        return existing
      }

      const project = await projectRepository.create({
        github_id: repo.id,
        name: repo.name,
        description: repo.description,
        url: repo.html_url,
        technologies: repo.topics.length > 0 ? repo.topics : repo.language ? [repo.language] : [],
      })

      return project
    } catch (error) {
      console.error('Error syncing repository to Supabase:', error)
      throw error
    }
  },
}

