import express from 'express'
import cors from 'cors'
import { WebSocketServer } from 'ws'
import http from 'http'
import Database from 'better-sqlite3'
import { Resend } from 'resend'
import OpenAI from 'openai'
import { templates, industries, getTemplatesByIndustry, getTemplate, searchTemplates, getAllIndustries } from './templates.js'

// Initialize services
const app = express()
app.use(cors())
app.use(express.json())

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
            <html>
            <head>
              <style>
                body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #f4f4f4; margin: 0; padding: 20px; }
                .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
                .header { background: linear-gradient(135deg, #10b981, #059669); padding: 40px 20px; text-align: center; }
                .header h1 { color: white; margin: 0; font-size: 28px; }
                .content { padding: 40px 30px; }
                .template-card { background: #f9fafb; border-radius: 8px; padding: 20px; margin: 20px 0; border-left: 4px solid #10b981; }
                .btn { display: inline-block; background: #10b981; color: white; padding: 14px 28px; border-radius: 8px; text-decoration: none; font-weight: 600; margin-top: 20px; }
                .features { margin: 15px 0; }
                .feature { display: inline-block; background: #ecfdf5; color: #059669; padding: 4px 10px; border-radius: 20px; font-size: 12px; margin: 3px; }
                .footer { background: #f9fafb; padding: 20px; text-align: center; color: #6b7280; font-size: 14px; }
              </style>
            </head>
            <body>
              <div class="container">
                <div class="header">
                  <h1>Merktop UI</h1>
                </div>
                <div class="content">
                  <h2>Hello!</h2>
                  <p>Thank you for your interest in our templates. Here's your access to the demo you requested:</p>

                  <div class="template-card">
                    <h3 style="margin-top:0;">${finalName}</h3>
                    <p style="color:#6b7280;">${finalDescription}</p>
                    <div class="features">
                      ${finalFeatures.map(f => `<span class="feature">${f}</span>`).join('') || ''}
                    </div>
                  </div>

                  <a href="${finalUrl}" class="btn">View Demo Now →</a>

                  <p style="margin-top: 30px; color: #6b7280;">
                    Have questions? Reply to this email and we'll help you out.
                  </p>
                </div>
                <div class="footer">
                  <p>© 2024 Merktop UI - Templates for Every Industry</p>
                </div>
              </div>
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
