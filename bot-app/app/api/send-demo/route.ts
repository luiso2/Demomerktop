import { Resend } from 'resend'
import { templates } from '@/lib/templates'
import { corsJson, corsOptions } from '@/lib/cors'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, template_id } = body as { email?: string; template_id?: string }

    if (!email || !template_id) {
      return corsJson(
        { error: 'Both "email" and "template_id" are required' },
        400
      )
    }

    const template = templates.find(t => t.id === template_id)
    if (!template) {
      return corsJson({ error: 'Template not found' }, 404)
    }

    const resend = new Resend(process.env.RESEND_API_KEY)
    await resend.emails.send({
      from: 'Merktop Demos <demos@merktop.com>',
      to: email,
      subject: `Your Demo: ${template.name} - Merktop`,
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0a0a0a; color: #ffffff; border-radius: 12px; overflow: hidden;">
          <div style="background: linear-gradient(135deg, #6366f1, #8b5cf6); padding: 32px; text-align: center;">
            <h1 style="margin: 0; font-size: 24px; color: #fff;">Merktop</h1>
            <p style="margin: 8px 0 0; color: rgba(255,255,255,0.85); font-size: 14px;">Your interactive demo is ready</p>
          </div>
          <div style="padding: 32px;">
            <h2 style="margin: 0 0 8px; font-size: 20px; color: #e2e8f0;">${template.name}</h2>
            <p style="margin: 0 0 24px; color: #94a3b8; font-size: 14px; line-height: 1.6;">${template.description}</p>
            <a href="${template.url}" style="display: inline-block; background: linear-gradient(135deg, #6366f1, #8b5cf6); color: #fff; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-weight: 600; font-size: 16px;">
              View Live Demo &rarr;
            </a>
            <p style="margin: 24px 0 0; color: #64748b; font-size: 12px;">Industries: ${template.industries.join(', ')}</p>
          </div>
          <div style="padding: 16px 32px; background: #111; text-align: center;">
            <p style="margin: 0; color: #475569; font-size: 12px;">&copy; ${new Date().getFullYear()} Merktop. All rights reserved.</p>
          </div>
        </div>
      `,
    })

    return corsJson({
      success: true,
      message: `Demo link for "${template.name}" sent to ${email}`,
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to send email'
    return corsJson({ error: message }, 500)
  }
}

export async function OPTIONS() {
  return corsOptions()
}
