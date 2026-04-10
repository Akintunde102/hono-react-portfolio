export interface Project {
  id: string
  title: string
  description: string
  tech: string[]
  github: string
  live: string
  highlights: string[]
}

export interface Skill {
  id: string
  name: string
  category: 'frontend' | 'backend' | 'devops' | 'tools'
  level: number // 1-100
}

export interface ContactMessage {
  name: string
  email: string
  message: string
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
}
