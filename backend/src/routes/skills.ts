import { Hono } from 'hono'
import type { Skill, ApiResponse } from '../types'

const skills: Skill[] = [
  // Frontend
  { id: '1', name: 'React', category: 'frontend', level: 95 },
  { id: '2', name: 'TypeScript', category: 'frontend', level: 90 },
  { id: '3', name: 'Tailwind CSS', category: 'frontend', level: 92 },
  { id: '4', name: 'Next.js', category: 'frontend', level: 85 },
  // Backend
  { id: '5', name: 'Hono', category: 'backend', level: 88 },
  { id: '6', name: 'Node.js', category: 'backend', level: 90 },
  { id: '7', name: 'PostgreSQL', category: 'backend', level: 82 },
  { id: '8', name: 'REST APIs', category: 'backend', level: 95 },
  // DevOps
  { id: '9', name: 'Docker', category: 'devops', level: 78 },
  { id: '10', name: 'Git', category: 'devops', level: 90 },
  { id: '11', name: 'CI/CD', category: 'devops', level: 75 },
  { id: '12', name: 'Linux', category: 'devops', level: 80 },
]

export const skillsRoute = new Hono()

skillsRoute.get('/skills', (c) => {
  const category = c.req.query('category')

  let filteredSkills = skills
  if (category) {
    filteredSkills = skills.filter((s) => s.category === category)
  }

  const response: ApiResponse<Skill[]> = {
    success: true,
    data: filteredSkills,
  }
  return c.json(response)
})

skillsRoute.get('/about', (c) => {
  const about = {
    name: 'Your Name',
    title: 'Full Stack Developer',
    tagline: 'Turning caffeine into clean code since 2020 ☕',
    bio: "I'm a passionate developer who loves building fast, type-safe applications. Currently vibing with Hono on the backend and React on the frontend. When I'm not coding, you'll find me exploring new tech or debugging at 2am.",
    vibeCheck: [
      'Building cool stuff 🚀',
      'Shipping fast ⚡',
      'No caffeine, no code ☕',
      'GenZ aesthetics only 🎨',
    ],
    stats: {
      yearsCoding: 4,
      projectsBuilt: 20,
      coffeeConsumed: 3650,
    },
  }

  const response: ApiResponse<typeof about> = {
    success: true,
    data: about,
  }
  return c.json(response)
})
