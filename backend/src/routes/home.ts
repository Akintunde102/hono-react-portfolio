import { Hono } from 'hono'

export const homeRoute = new Hono()

homeRoute.get('/', (c) => {
  return c.json({
    message: 'Welcome to my portfolio API! 🚀',
    version: '1.0.0',
    endpoints: {
      GET: {
        '/api/projects': 'Get all projects',
        '/api/skills': 'Get all skills',
        '/api/about': 'Get about info',
      },
      POST: {
        '/api/contact': 'Send a message',
      },
    },
  })
})
