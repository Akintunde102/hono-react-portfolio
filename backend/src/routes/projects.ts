import { Hono } from 'hono'
import type { Project, ApiResponse } from '../types'

const projects: Project[] = [
  {
    id: '1',
    title: 'Hono + React Portfolio',
    description: 'A lightning-fast portfolio with Hono backend and React frontend. Features smooth animations and GenZ aesthetics.',
    tech: ['Hono', 'React', 'TypeScript', 'Tailwind CSS'],
    github: 'https://github.com/yourusername/portfolio',
    live: 'https://yourportfolio.dev',
    highlights: [
      '⚡ Sub-50ms API response times',
      '🎨 Fully responsive design',
      '🔒 Type-safe end-to-end',
    ],
  },
  {
    id: '2',
    title: 'Task Management API',
    description: 'RESTful API for task management with authentication, real-time updates, and PostgreSQL storage.',
    tech: ['Hono', 'PostgreSQL', 'JWT', 'Zod'],
    github: 'https://github.com/yourusername/task-api',
    live: 'https://taskapi.vercel.app',
    highlights: [
      '🔐 JWT authentication',
      '📊 PostgreSQL with Prisma ORM',
      '✅ Input validation with Zod',
    ],
  },
  {
    id: '3',
    title: 'Real-time Chat App',
    description: 'WebSocket-powered chat application with rooms, typing indicators, and message history.',
    tech: ['Hono', 'WebSockets', 'React', 'Redis'],
    github: 'https://github.com/yourusername/chat-app',
    live: 'https://chat.yourapp.dev',
    highlights: [
      '💬 Real-time messaging',
      '🏠 Chat rooms support',
      '⌨️ Typing indicators',
    ],
  },
]

export const projectsRoute = new Hono()

projectsRoute.get('/projects', (c) => {
  const response: ApiResponse<Project[]> = {
    success: true,
    data: projects,
  }
  return c.json(response)
})

projectsRoute.get('/projects/:id', (c) => {
  const id = c.req.param('id')
  const project = projects.find((p) => p.id === id)

  if (!project) {
    const response: ApiResponse<null> = {
      success: false,
      error: 'Project not found',
    }
    return c.json(response, 404)
  }

  const response: ApiResponse<Project> = {
    success: true,
    data: project,
  }
  return c.json(response)
})
