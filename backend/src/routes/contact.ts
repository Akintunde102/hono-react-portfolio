import { Hono } from 'hono'
import type { ContactMessage, ApiResponse } from '../types'

export const contactRoute = new Hono()

contactRoute.post('/contact', async (c) => {
  try {
    const body = await c.req.json<ContactMessage>()

    // Validate required fields
    if (!body.name || !body.email || !body.message) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Missing required fields: name, email, message',
      }
      return c.json(response, 400)
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.email)) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Invalid email format',
      }
      return c.json(response, 400)
    }

    // In production, you would:
    // - Save to database
    // - Send email notification
    // - etc.
    console.log('📬 New contact form submission:', body)

    const response: ApiResponse<{ message: string }> = {
      success: true,
      data: {
        message: 'Slay! Your message has been received. Will get back to you soon! 💅',
      },
    }
    return c.json(response)
  } catch (error) {
    const response: ApiResponse<null> = {
      success: false,
      error: 'Invalid request body',
    }
    return c.json(response, 400)
  }
})
