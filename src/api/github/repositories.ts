import { env } from '@/lib/env'

export interface GitHubRepository {
  id: number
  name: string
  full_name: string
  description: string | null
  html_url: string
  homepage: string | null
  language: string | null
  topics: string[]
  stargazers_count: number
  forks_count: number
  created_at: string
  updated_at: string
  pushed_at: string
  default_branch: string
  archived: boolean
  disabled: boolean
}

export async function fetchGitHubRepositories(): Promise<GitHubRepository[]> {
  const username = env.VITE_GITHUB_USERNAME
  const token = env.VITE_GITHUB_TOKEN

  const headers: HeadersInit = {
    Accept: 'application/vnd.github.v3+json',
  }

  if (token) {
    headers.Authorization = `token ${token}`
  }

  const response = await fetch(
    `https://api.github.com/users/${username}/repos?sort=updated&per_page=100&type=public`,
    { headers }
  )

  if (!response.ok) {
    throw new Error(`Failed to fetch repositories: ${response.statusText}`)
  }

  const repos: GitHubRepository[] = await response.json()

  return repos.filter((repo) => !repo.archived && !repo.disabled)
}

