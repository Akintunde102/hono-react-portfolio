import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { cors } from 'cors'
import { projectsRoute } from './routes/projects'
import { skillsRoute } from './routes/skills'
import { contactRoute } from './routes/contact'
import { homeRoute } from './routes/home'

const app = new Hono()

// Middleware
app.use('*', cors())

// Routes
app.route('/', homeRoute)
app.route('/api', projectsRoute)
app.route('/api', skillsRoute)
app.route('/api', contactRoute)

// Health check
app.get('/health', (c) => c.json({ status: 'ok', timestamp: new Date().toISOString() }))

const port = 3000
console.log(`🔥 Hono server running on http://localhost:${port}`)

serve({
  fetch: app.fetch,
  port,
})

export default app
