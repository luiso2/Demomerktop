import express from 'express'
import cors from 'cors'
import { WebSocketServer } from 'ws'
import http from 'http'
import Database from 'better-sqlite3'
import { Resend } from 'resend'
import OpenAI from 'openai'
import { templates, industries, getTemplatesByIndustry, getTemplate, searchTemplates, getAllIndustries } from './templates.js'

import path from 'path'
import { fileURLToPath } from 'url'

// ES Module dirname
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Initialize services
const app = express()
app.use(cors())
app.use(express.json())

// Serve static files from public directory
// Note: In Docker/Railway, the app runs from /app, so public is at /app/public
const publicPath = process.env.NODE_ENV === 'production'
  ? path.join(process.cwd(), 'public')
  : path.join(__dirname, '../public')
console.log('Static files path:', publicPath)
app.use('/static', express.static(publicPath))

const PORT = process.env.PORT || 3002

// Initialize SQLite database
const db = new Database('leads.db')
db.exec(`
  CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL,
    template_id TEXT,
    template_name TEXT,
    industry TEXT,
    source TEXT DEFAULT 'bot',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`)
console.log('Database initialized')

// Initialize Resend
const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null

// Initialize OpenAI
const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null

// Store active browser sessions
const sessions = new Map()

// ========== EMAIL ENDPOINTS ==========

// Save lead and send email
app.post('/api/leads', async (req, res) => {
  const { email, templateId, templateName, templateUrl, templateDescription } = req.body

  if (!email) {
    return res.status(400).json({ error: 'Email is required' })
  }

  try {
    const template = getTemplate(templateId)

    // Use template from DB or create from request data
    const finalName = template?.name || templateName || 'Demo'
    const finalUrl = template?.url || templateUrl
    const finalDescription = template?.description || templateDescription || 'A powerful business template for your needs.'
    const finalFeatures = template?.features || []

    // Save to database
    const stmt = db.prepare('INSERT INTO leads (email, template_id, template_name, industry) VALUES (?, ?, ?, ?)')
    const result = stmt.run(email, templateId || null, finalName, template?.industry || null)

    console.log(`Lead saved: ${email} for ${finalName} (ID: ${result.lastInsertRowid})`)

    // Send email if Resend is configured and we have a URL
    if (resend && finalUrl) {
      try {
        await resend.emails.send({
          from: 'Merktop UI <onboarding@resend.dev>',
          to: email,
          subject: `Your access to ${finalName} - Merktop UI`,
          html: `
            <!DOCTYPE html>
            <html lang="en">
            <head>
              <meta charset="UTF-8">
              <meta name="viewport" content="width=device-width, initial-scale=1.0">
              <meta http-equiv="X-UA-Compatible" content="IE=edge">
              <title>Your Demo Access - Merktop UI</title>
              <!--[if mso]>
              <noscript>
                <xml>
                  <o:OfficeDocumentSettings>
                    <o:PixelsPerInch>96</o:PixelsPerInch>
                  </o:OfficeDocumentSettings>
                </xml>
              </noscript>
              <![endif]-->
              <style>
                /* Reset */
                body, table, td, p, a, li { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
                table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
                img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
                body { margin: 0 !important; padding: 0 !important; width: 100% !important; }

                /* Mobile */
                @media only screen and (max-width: 600px) {
                  .container { width: 100% !important; }
                  .content { padding: 30px 20px !important; }
                  .header { padding: 40px 20px !important; }
                  .header-title { font-size: 28px !important; }
                  .header-subtitle { font-size: 14px !important; }
                  .template-card { padding: 20px !important; }
                  .template-title { font-size: 20px !important; }
                  .template-desc { font-size: 14px !important; }
                  .btn { display: block !important; width: 100% !important; text-align: center !important; padding: 18px 24px !important; font-size: 16px !important; }
                  .feature { font-size: 11px !important; padding: 6px 10px !important; }
                  .footer { padding: 24px 20px !important; }
                  .footer-text { font-size: 12px !important; }
                  .divider { margin: 24px 0 !important; }
                }
              </style>
            </head>
            <body style="margin: 0; padding: 0; background-color: #0a0a0f; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
              <!-- Dark gradient background wrapper -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background: linear-gradient(180deg, #0a0a0f 0%, #0f172a 50%, #0a0a0f 100%);">
                <tr>
                  <td align="center" style="padding: 40px 16px;">
                    <!-- Main container -->
                    <table role="presentation" class="container" width="600" cellspacing="0" cellpadding="0" border="0" style="background: linear-gradient(145deg, #1a1a2e 0%, #16213e 100%); border-radius: 24px; overflow: hidden; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05);">

                      <!-- Hero Image Section -->
                      <tr>
                        <td align="center" style="padding: 0;">
                          <img src="https://files.catbox.moe/2gkzi3.png" alt="Merktop - Move Beyond Update to Dominate" style="width: 100%; max-width: 600px; height: auto; display: block; border-radius: 24px 24px 0 0;" />
                        </td>
                      </tr>

                      <!-- Premium Header with Glow Effect -->
                      <tr>
                        <td class="header" align="center" style="padding: 40px 30px 30px; background: linear-gradient(135deg, rgba(234,179,8,0.15) 0%, rgba(168,85,247,0.1) 50%, rgba(59,130,246,0.1) 100%); position: relative;">
                          <!-- Logo/Brand -->
                          <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                            <tr>
                              <td align="center">
                                <h1 class="header-title" style="color: #ffffff; margin: 0 0 8px 0; font-size: 36px; font-weight: 800; letter-spacing: -0.5px; text-shadow: 0 2px 20px rgba(234,179,8,0.3);">MERKTOP</h1>
                                <p class="header-subtitle" style="color: #eab308; margin: 0; font-size: 14px; font-weight: 600; letter-spacing: 4px; text-transform: uppercase;">Premium Templates</p>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>

                      <!-- Main Content -->
                      <tr>
                        <td class="content" style="padding: 40px 40px;">
                          <!-- Greeting -->
                          <h2 style="color: #ffffff; margin: 0 0 12px 0; font-size: 26px; font-weight: 700;">Your Demo is Ready 🚀</h2>
                          <p style="color: rgba(255,255,255,0.7); margin: 0 0 32px 0; font-size: 16px; line-height: 1.7;">
                            Thank you for choosing Merktop. Your exclusive access to the demo template is ready below.
                          </p>

                          <!-- Divider with glow -->
                          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                            <tr>
                              <td class="divider" style="padding: 16px 0;">
                                <div style="height: 1px; background: linear-gradient(90deg, transparent 0%, rgba(234,179,8,0.5) 50%, transparent 100%);"></div>
                              </td>
                            </tr>
                          </table>

                          <!-- Template Card - Premium Style -->
                          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                            <tr>
                              <td class="template-card" style="background: linear-gradient(145deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%); border-radius: 16px; padding: 28px; border: 1px solid rgba(255,255,255,0.1); box-shadow: 0 4px 20px rgba(0,0,0,0.2);">
                                <!-- Template badge -->
                                <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin-bottom: 16px;">
                                  <tr>
                                    <td style="background: linear-gradient(135deg, #eab308 0%, #f59e0b 100%); padding: 6px 14px; border-radius: 20px;">
                                      <span style="color: #000000; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px;">Premium Template</span>
                                    </td>
                                  </tr>
                                </table>

                                <h3 class="template-title" style="color: #ffffff; margin: 0 0 12px 0; font-size: 24px; font-weight: 700;">${finalName}</h3>
                                <p class="template-desc" style="color: rgba(255,255,255,0.6); margin: 0 0 20px 0; font-size: 15px; line-height: 1.6;">${finalDescription}</p>

                                ${finalFeatures.length > 0 ? `
                                <!-- Features -->
                                <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin-bottom: 8px;">
                                  <tr>
                                    <td>
                                      ${finalFeatures.map(f => `<span class="feature" style="display: inline-block; background: rgba(234,179,8,0.15); color: #eab308; padding: 8px 14px; border-radius: 8px; font-size: 12px; margin: 4px 8px 4px 0; font-weight: 600; border: 1px solid rgba(234,179,8,0.2);">${f}</span>`).join('')}
                                    </td>
                                  </tr>
                                </table>
                                ` : ''}
                              </td>
                            </tr>
                          </table>

                          <!-- CTA Button - Premium Large -->
                          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top: 32px;">
                            <tr>
                              <td align="center">
                                <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                                  <tr>
                                    <td style="border-radius: 16px; background: linear-gradient(135deg, #eab308 0%, #f59e0b 50%, #fbbf24 100%); box-shadow: 0 15px 50px rgba(234,179,8,0.4), 0 5px 20px rgba(234,179,8,0.3), inset 0 1px 0 rgba(255,255,255,0.3);">
                                      <a href="${finalUrl}" class="btn" style="display: inline-block; color: #000000; padding: 22px 60px; border-radius: 16px; text-decoration: none; font-weight: 800; font-size: 18px; letter-spacing: 0.5px; text-transform: uppercase;">
                                        🚀 Access Your Demo
                                      </a>
                                    </td>
                                  </tr>
                                </table>
                              </td>
                            </tr>
                          </table>

                          <!-- Secondary link -->
                          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top: 16px;">
                            <tr>
                              <td align="center">
                                <p style="color: rgba(255,255,255,0.5); margin: 0; font-size: 12px;">
                                  Or copy this link: <a href="${finalUrl}" style="color: #eab308; text-decoration: underline;">${finalUrl}</a>
                                </p>
                              </td>
                            </tr>
                          </table>

                          <!-- Pro tip for best experience -->
                          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top: 24px;">
                            <tr>
                              <td align="center" style="background: rgba(59,130,246,0.1); border: 1px solid rgba(59,130,246,0.2); border-radius: 12px; padding: 16px 20px;">
                                <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                                  <tr>
                                    <td style="padding-right: 12px;">
                                      <span style="font-size: 20px;">💻</span>
                                    </td>
                                    <td>
                                      <p style="color: rgba(255,255,255,0.8); margin: 0; font-size: 13px; line-height: 1.5; text-align: left;">
                                        <strong style="color: #60a5fa;">Pro tip:</strong> For the best experience and full resolution, we recommend viewing this demo on a desktop or laptop computer.
                                      </p>
                                    </td>
                                  </tr>
                                </table>
                              </td>
                            </tr>
                          </table>

                          <!-- Help text -->
                          <p style="color: rgba(255,255,255,0.5); margin: 24px 0 0 0; font-size: 14px; line-height: 1.6; text-align: center;">
                            Questions? Just reply to this email — we're here to help.
                          </p>
                        </td>
                      </tr>

                      <!-- Footer -->
                      <tr>
                        <td class="footer" align="center" style="padding: 40px 40px; background: linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.5) 100%); border-top: 1px solid rgba(234,179,8,0.2);">
                          <!-- Social proof -->
                          <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin-bottom: 20px;">
                            <tr>
                              <td align="center">
                                <span style="display: inline-block; background: rgba(234,179,8,0.1); border: 1px solid rgba(234,179,8,0.2); color: #eab308; padding: 8px 16px; border-radius: 20px; font-size: 12px; font-weight: 600;">⭐ Trusted by 500+ businesses</span>
                              </td>
                            </tr>
                          </table>
                          <p class="footer-text" style="color: rgba(255,255,255,0.5); margin: 0 0 8px 0; font-size: 14px; font-weight: 600;">© 2026 Merktop · Premium Business Templates</p>
                          <p style="color: rgba(255,255,255,0.4); margin: 0; font-size: 13px;">Move Beyond "Update" — Dominate Your Industry</p>
                        </td>
                      </tr>
                    </table>

                    <!-- Powered by badge -->
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin-top: 24px;">
                      <tr>
                        <td align="center">
                          <p style="color: rgba(255,255,255,0.4); font-size: 12px; margin: 0;">Powered by <span style="color: #eab308; font-weight: 600;">Merktop AI</span> ⚡</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </body>
            </html>
          `
        })
        console.log(`Email sent to ${email} for ${finalName}`)
      } catch (emailError) {
        console.error('Failed to send email:', emailError.message)
      }
    } else if (resend && !finalUrl) {
      console.log(`No URL provided for ${finalName}, skipping email`)
    }

    res.json({
      success: true,
      id: result.lastInsertRowid,
      emailSent: !!(resend && finalUrl)
    })

  } catch (error) {
    console.error('Error saving lead:', error)
    res.status(500).json({ error: 'Failed to save lead' })
  }
})

// Get all leads
app.get('/api/leads', (req, res) => {
  const leads = db.prepare('SELECT * FROM leads ORDER BY created_at DESC').all()
  res.json(leads)
})

// Get leads count
app.get('/api/leads/count', (req, res) => {
  const count = db.prepare('SELECT COUNT(*) as count FROM leads').get()
  res.json(count)
})

// Get leads by industry
app.get('/api/leads/by-industry', (req, res) => {
  const stats = db.prepare(`
    SELECT industry, COUNT(*) as count
    FROM leads
    WHERE industry IS NOT NULL
    GROUP BY industry
    ORDER BY count DESC
  `).all()
  res.json(stats)
})

// ========== AI NARRATION ENDPOINT ==========

app.post('/api/narrate', async (req, res) => {
  const { demoId, step, context } = req.body

  if (!openai) {
    return res.json({
      narration: context || 'Demo in progress...',
      source: 'fallback'
    })
  }

  const template = getTemplate(demoId)
  const templateName = template?.name || demoId

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: `You are an expert software demo guide. You explain clearly, concisely and in a friendly manner what the user is seeing.
                    You speak in English. Your explanations are maximum 2 sentences.
                    The current demo is: ${templateName} - ${template?.description || ''}
                    Key features: ${template?.features?.join(', ') || 'various features'}`
        },
        {
          role: 'user',
          content: `The user is on step ${step + 1}. ${context || 'Explain what they are seeing on screen.'}`
        }
      ],
      max_tokens: 100,
      temperature: 0.7
    })

    res.json({
      narration: completion.choices[0]?.message?.content || context,
      source: 'openai'
    })

  } catch (error) {
    console.error('OpenAI error:', error.message)
    res.json({
      narration: context || 'Continuing with the demo...',
      source: 'fallback'
    })
  }
})

// ========== TEMPLATES API ==========

// Get all industries with template counts
app.get('/api/industries', (req, res) => {
  res.json(getAllIndustries())
})

// Get templates by industry
app.get('/api/templates/industry/:industryId', (req, res) => {
  const industryTemplates = getTemplatesByIndustry(req.params.industryId)
  res.json(industryTemplates)
})

// Search templates
app.get('/api/templates/search', (req, res) => {
  const { q } = req.query
  if (!q) {
    return res.json(templates.slice(0, 20))
  }
  res.json(searchTemplates(q))
})

// Get all templates
app.get('/api/templates', (req, res) => {
  const { limit = 100, industry } = req.query
  let result = templates

  if (industry) {
    result = getTemplatesByIndustry(industry)
  }

  res.json(result.slice(0, parseInt(limit)))
})

// Get single template
app.get('/api/templates/:id', (req, res) => {
  const template = getTemplate(req.params.id)
  if (template) {
    res.json(template)
  } else {
    res.status(404).json({ error: 'Template not found' })
  }
})

// ========== SECTORS ENDPOINT ==========

app.get('/api/sectors', (req, res) => {
  const sectorDefs = [
    { id: 'technology', name: 'Technology', icon: '⚡', description: 'AI, SaaS, and tech solutions', industry_ids: ['ai', 'saas', 'tech'] },
    { id: 'services', name: 'Services', icon: '🏢', description: 'Professional and personal services', industry_ids: ['health', 'beauty', 'fitness', 'home-services', 'legal', 'finance'] },
    { id: 'commerce', name: 'Commerce', icon: '🛒', description: 'E-commerce, automotive, and real estate', industry_ids: ['ecommerce', 'automotive', 'real-estate'] },
    { id: 'creative', name: 'Creative', icon: '🎨', description: 'Creative industries and entertainment', industry_ids: ['creative', 'entertainment'] },
  ]
  const allIndustries = getAllIndustries()
  const sectors = sectorDefs.map(s => ({
    ...s,
    industries: allIndustries.filter(ind => s.industry_ids.includes(ind.id)),
  }))
  res.json(sectors)
})

// ========== SEND DEMO EMAIL (for GPT Actions) ==========

app.post('/api/send-demo', async (req, res) => {
  const { email, template_id } = req.body

  if (!email || !template_id) {
    return res.status(400).json({ error: 'Both "email" and "template_id" are required' })
  }

  const template = getTemplate(template_id)
  if (!template) {
    return res.status(404).json({ error: 'Template not found' })
  }

  if (!resend) {
    return res.status(500).json({ error: 'Email service not configured' })
  }

  try {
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
            <p style="margin: 24px 0 0; color: #64748b; font-size: 12px;">Features: ${template.features.join(', ')}</p>
          </div>
          <div style="padding: 16px 32px; background: #111; text-align: center;">
            <p style="margin: 0; color: #475569; font-size: 12px;">&copy; ${new Date().getFullYear()} Merktop. All rights reserved.</p>
          </div>
        </div>
      `,
    })

    res.json({
      success: true,
      message: `Demo link for "${template.name}" sent to ${email}`,
    })
  } catch (error) {
    console.error('Send demo email error:', error.message)
    res.status(500).json({ error: error.message || 'Failed to send email' })
  }
})

// ========== DEMO CONTROLLER (WebSocket) ==========

// Create HTTP server
const server = http.createServer(app)

// WebSocket server for real-time demo control
const wss = new WebSocketServer({ server })

wss.on('connection', (ws) => {
  console.log('WebSocket client connected')

  ws.on('message', async (message) => {
    try {
      const data = JSON.parse(message.toString())

      switch (data.type) {
        case 'start_demo':
          await startDemo(ws, data.demoId)
          break
        case 'execute_step':
          await executeStep(ws, data.sessionId, data.stepIndex)
          break
        case 'custom_action':
          await customAction(ws, data.sessionId, data.action)
          break
        case 'end_demo':
          await endDemo(data.sessionId)
          ws.send(JSON.stringify({ type: 'demo_ended', sessionId: data.sessionId }))
          break
      }
    } catch (error) {
      ws.send(JSON.stringify({ type: 'error', message: error.message }))
    }
  })

  ws.on('close', () => {
    console.log('WebSocket client disconnected')
  })
})

async function startDemo(ws, demoId) {
  const template = getTemplate(demoId)
  if (!template) {
    ws.send(JSON.stringify({ type: 'error', message: 'Template not found' }))
    return
  }

  const sessionId = Date.now().toString()
  const guide = {
    url: template.url,
    name: template.name,
    steps: [
      { action: 'wait', duration: 2000, narration: `Welcome to ${template.name}. Let me show you how it works.` },
      { action: 'screenshot', narration: `This is the main view of ${template.name}.` },
      { action: 'scroll', y: 300, narration: 'Let\'s explore the different sections...' },
      { action: 'screenshot', narration: template.description },
    ]
  }

  try {
    // Dynamic import of playwright
    const { chromium } = await import('playwright')

    // Launch browser
    const browser = await chromium.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    })

    const context = await browser.newContext({
      viewport: { width: 1280, height: 720 }
    })

    const page = await context.newPage()

    // Store session
    sessions.set(sessionId, { browser, context, page, guide, currentStep: 0 })

    // Navigate to demo
    await page.goto(guide.url, { waitUntil: 'networkidle', timeout: 30000 })

    // Take initial screenshot
    const screenshot = await page.screenshot({ type: 'png' })

    // Generate AI narration for first step
    let narration = guide.steps[0]?.narration || 'Demo started'
    if (openai) {
      try {
        const completion = await openai.chat.completions.create({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: `You are a demo guide. Greet the user and introduce ${template.name} in maximum 2 sentences in English. Features: ${template.features?.join(', ')}` },
            { role: 'user', content: 'Greet and introduce the demo.' }
          ],
          max_tokens: 80
        })
        narration = completion.choices[0]?.message?.content || narration
      } catch (e) {
        console.log('AI narration fallback:', e.message)
      }
    }

    ws.send(JSON.stringify({
      type: 'demo_started',
      sessionId,
      demoId,
      totalSteps: guide.steps.length,
      screenshot: screenshot.toString('base64'),
      narration
    }))

  } catch (error) {
    console.error('Start demo error:', error)
    ws.send(JSON.stringify({ type: 'error', message: error.message }))
  }
}

async function executeStep(ws, sessionId, stepIndex) {
  const session = sessions.get(sessionId)
  if (!session) {
    ws.send(JSON.stringify({ type: 'error', message: 'Session not found' }))
    return
  }

  const { page, guide } = session
  const step = guide.steps[stepIndex]

  if (!step) {
    ws.send(JSON.stringify({ type: 'error', message: 'Step not found' }))
    return
  }

  try {
    switch (step.action) {
      case 'wait':
        await page.waitForTimeout(step.duration || 1000)
        break
      case 'click':
        if (step.selector) {
          await page.click(step.selector).catch(() => {})
        }
        break
      case 'type':
        if (step.selector && step.text) {
          await page.fill(step.selector, step.text)
        }
        break
      case 'scroll':
        await page.evaluate((y) => window.scrollBy(0, y), step.y || 300)
        break
      case 'screenshot':
        break
    }

    await page.waitForTimeout(500)

    const screenshot = await page.screenshot({ type: 'png' })

    // Generate AI narration
    let narration = step.narration
    if (openai) {
      try {
        const completion = await openai.chat.completions.create({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: `Guide for ${guide.name}. Explain step ${stepIndex + 1} in maximum 2 sentences in English.` },
            { role: 'user', content: `Action: ${step.action}. Context: ${step.narration}` }
          ],
          max_tokens: 80
        })
        narration = completion.choices[0]?.message?.content || narration
      } catch (e) {
        console.log('AI narration fallback')
      }
    }

    ws.send(JSON.stringify({
      type: 'step_completed',
      sessionId,
      stepIndex,
      narration,
      screenshot: screenshot.toString('base64'),
      isLastStep: stepIndex === guide.steps.length - 1
    }))

    session.currentStep = stepIndex + 1

  } catch (error) {
    ws.send(JSON.stringify({ type: 'error', message: error.message }))
  }
}

async function customAction(ws, sessionId, action) {
  const session = sessions.get(sessionId)
  if (!session) {
    ws.send(JSON.stringify({ type: 'error', message: 'Session not found' }))
    return
  }

  const { page } = session

  try {
    switch (action.type) {
      case 'click':
        await page.click(action.selector)
        break
      case 'scroll':
        await page.evaluate((y) => window.scrollBy(0, y), action.y)
        break
      case 'goto':
        await page.goto(action.url, { waitUntil: 'networkidle' })
        break
    }

    await page.waitForTimeout(500)
    const screenshot = await page.screenshot({ type: 'png' })

    ws.send(JSON.stringify({
      type: 'action_completed',
      sessionId,
      screenshot: screenshot.toString('base64')
    }))

  } catch (error) {
    ws.send(JSON.stringify({ type: 'error', message: error.message }))
  }
}

async function endDemo(sessionId) {
  const session = sessions.get(sessionId)
  if (session) {
    await session.browser.close()
    sessions.delete(sessionId)
    console.log(`Demo session ${sessionId} ended`)
  }
}

// ========== LEGACY ENDPOINTS (for backwards compatibility) ==========

app.get('/api/demos', (req, res) => {
  res.json(templates.map(t => ({
    id: t.id,
    name: t.name,
    url: t.url,
    description: t.description
  })))
})

app.get('/api/demos/:id', (req, res) => {
  const template = getTemplate(req.params.id)
  if (template) {
    res.json({
      id: template.id,
      name: template.name,
      url: template.url,
      description: template.description,
      features: template.features
    })
  } else {
    res.status(404).json({ error: 'Demo not found' })
  }
})

// ========== HEALTH & STATUS ==========

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    sessions: sessions.size,
    templates: templates.length,
    industries: industries.length,
    services: {
      database: true,
      resend: !!resend,
      openai: !!openai
    }
  })
})

// Cleanup on exit
process.on('SIGINT', async () => {
  console.log('Shutting down...')
  for (const [, session] of sessions) {
    await session.browser.close()
  }
  db.close()
  process.exit()
})

server.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════════════════════════╗
║  Merktop Demo Controller v2.0                            ║
╠══════════════════════════════════════════════════════════╣
║  Port: ${PORT}                                               ║
║  Templates: ${templates.length} across ${industries.length} industries                     ║
║  Database: SQLite (leads.db)                             ║
║  Resend: ${resend ? 'Connected' : 'Not configured'}                                   ║
║  OpenAI: ${openai ? 'Connected' : 'Not configured'}                                   ║
╚══════════════════════════════════════════════════════════╝
  `)
})
