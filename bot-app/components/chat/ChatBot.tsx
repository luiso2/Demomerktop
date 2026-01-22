'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChatMessage } from './ChatMessage'
import { WidgetCards } from './WidgetCards'
import { WidgetPills } from './WidgetPills'
import { WidgetGrid } from './WidgetGrid'
import { DemoPreview } from './DemoPreview'
import { EmailCapture } from './EmailCapture'
import { api } from '../../lib/api'

type Message = {
  id: string
  type: 'bot' | 'user'
  content: string
  widget?: {
    type: 'cards' | 'pills' | 'grid' | 'demo' | 'email'
    data: any
  }
}

// Real industries that exist in the database (17 templates across 8 industries)
const REAL_INDUSTRIES = [
  { id: 'realestate', name: 'Real Estate', icon: '🏠', count: 1 },
  { id: 'marketing', name: 'Marketing & Sales', icon: '📈', count: 3 },
  { id: 'tech', name: 'Tech & AI', icon: '💻', count: 3 },
  { id: 'hr', name: 'HR & Recruiting', icon: '👥', count: 2 },
  { id: 'finance', name: 'Finance', icon: '💰', count: 1 },
  { id: 'ecommerce', name: 'E-commerce', icon: '🛍️', count: 1 },
  { id: 'productivity', name: 'Productivity', icon: '📋', count: 5 },
  { id: 'logistics', name: 'Logistics', icon: '🚚', count: 1 },
]

const initialMessages: Message[] = [
  {
    id: '1',
    type: 'bot',
    content: 'Hi! 👋 I\'m the Merktop UI assistant. I\'ll help you find the perfect template for your business.',
  },
  {
    id: '2',
    type: 'bot',
    content: 'How would you like to explore our templates?',
    widget: {
      type: 'pills',
      data: [
        { id: 'explore', label: '🔍 Browse all industries', action: 'explore_all' },
        { id: 'guide', label: '🎯 Guide me to my industry', action: 'guide_me' },
        { id: 'search', label: '🔎 Search templates', action: 'search_templates' },
      ]
    }
  }
]

export function ChatBot() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [isTyping, setIsTyping] = useState(false)
  const [industries, setIndustries] = useState<any[]>([])
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Fetch industries on mount
  useEffect(() => {
    fetchIndustries()
  }, [])

  const fetchIndustries = async () => {
    try {
      const response = await fetch(`${api.baseUrl}/api/industries`)
      if (response.ok) {
        const data = await response.json()
        setIndustries(data)
      }
    } catch (error) {
      console.log('Using fallback industries')
    }
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const addMessage = (message: Omit<Message, 'id'>) => {
    const newMessage = { ...message, id: Date.now().toString() }
    setMessages(prev => [...prev, newMessage])
  }

  const simulateBotResponse = async (response: Omit<Message, 'id'> | Omit<Message, 'id'>[]) => {
    setIsTyping(true)
    await new Promise(resolve => setTimeout(resolve, 800))
    setIsTyping(false)

    if (Array.isArray(response)) {
      response.forEach((msg, i) => {
        setTimeout(() => addMessage(msg), i * 300)
      })
    } else {
      addMessage(response)
    }
  }

  const handleWidgetAction = async (action: string, data?: any) => {
    switch (action) {
      case 'explore_all':
        addMessage({ type: 'user', content: 'I want to browse all industries' })
        await simulateBotResponse([
          {
            type: 'bot',
            content: 'Great choice! Here are all the industries we cover (17 templates):',
          },
          {
            type: 'bot',
            content: '',
            widget: {
              type: 'cards',
              data: industries.length > 0 ? industries : REAL_INDUSTRIES
            }
          }
        ])
        break

      case 'guide_me':
        addMessage({ type: 'user', content: 'Help me find my industry' })
        await simulateBotResponse({
          type: 'bot',
          content: 'What best describes your business?',
          widget: {
            type: 'pills',
            data: [
              { id: 'tech', label: '💻 Tech & AI', action: 'show_tech' },
              { id: 'marketing', label: '📈 Marketing & Sales', action: 'show_marketing' },
              { id: 'productivity', label: '📋 Productivity', action: 'show_productivity' },
              { id: 'other', label: '🔍 Show all options', action: 'explore_all' },
            ]
          }
        })
        break

      case 'search_templates':
        addMessage({ type: 'user', content: 'I want to search for templates' })
        await simulateBotResponse({
          type: 'bot',
          content: 'What type of feature are you looking for?',
          widget: {
            type: 'pills',
            data: [
              { id: 'dashboard', label: '📊 Dashboard & Analytics', action: 'search_dashboard' },
              { id: 'kanban', label: '📋 Task Management', action: 'search_kanban' },
              { id: 'charts', label: '📈 Charts & Reports', action: 'search_charts' },
              { id: 'calendar', label: '📅 Calendar & Scheduling', action: 'search_calendar' },
            ]
          }
        })
        break

      // Industry handlers - using REAL industries from database
      case 'show_tech':
        addMessage({ type: 'user', content: 'Tech & AI' })
        await showIndustryTemplates('tech', 'Tech & AI')
        break

      case 'show_marketing':
        addMessage({ type: 'user', content: 'Marketing & Sales' })
        await showIndustryTemplates('marketing', 'Marketing & Sales')
        break

      case 'show_productivity':
        addMessage({ type: 'user', content: 'Productivity' })
        await showIndustryTemplates('productivity', 'Productivity')
        break

      case 'show_hr':
        addMessage({ type: 'user', content: 'HR & Recruiting' })
        await showIndustryTemplates('hr', 'HR & Recruiting')
        break

      case 'show_finance':
        addMessage({ type: 'user', content: 'Finance' })
        await showIndustryTemplates('finance', 'Finance')
        break

      case 'show_ecommerce':
        addMessage({ type: 'user', content: 'E-commerce' })
        await showIndustryTemplates('ecommerce', 'E-commerce')
        break

      case 'show_realestate':
        addMessage({ type: 'user', content: 'Real Estate' })
        await showIndustryTemplates('realestate', 'Real Estate')
        break

      case 'show_logistics':
        addMessage({ type: 'user', content: 'Logistics' })
        await showIndustryTemplates('logistics', 'Logistics')
        break

      // Search handlers - using features that exist in templates
      case 'search_dashboard':
        addMessage({ type: 'user', content: 'Dashboard & Analytics' })
        await searchAndShowTemplates('dashboard')
        break

      case 'search_kanban':
        addMessage({ type: 'user', content: 'Task Management' })
        await searchAndShowTemplates('kanban')
        break

      case 'search_charts':
        addMessage({ type: 'user', content: 'Charts & Reports' })
        await searchAndShowTemplates('charts')
        break

      case 'search_calendar':
        addMessage({ type: 'user', content: 'Calendar & Scheduling' })
        await searchAndShowTemplates('calendar')
        break

      case 'select_industry':
        addMessage({ type: 'user', content: `View ${data.name}` })
        await showIndustryTemplates(data.id, data.name)
        break

      case 'view_demo':
        addMessage({ type: 'user', content: `View demo: ${data.name}` })
        await simulateBotResponse({
          type: 'bot',
          content: '',
          widget: {
            type: 'email',
            data: data
          }
        })
        break

      case 'email_submitted':
        addMessage({ type: 'user', content: `Email: ${data.email}` })
        await simulateBotResponse([
          {
            type: 'bot',
            content: `Excellent! 📧 We'll send the link to "${data.template.name}" to ${data.email}. Here's the demo:`,
          },
          {
            type: 'bot',
            content: '',
            widget: {
              type: 'demo',
              data: data.template
            }
          }
        ])
        break

      case 'email_skipped':
        addMessage({ type: 'user', content: 'Just view demo' })
        await simulateBotResponse({
          type: 'bot',
          content: 'No problem. Here\'s the demo:',
          widget: {
            type: 'demo',
            data: data
          }
        })
        break

      case 'request_email_link':
        await simulateBotResponse({
          type: 'bot',
          content: '',
          widget: {
            type: 'email',
            data: data
          }
        })
        break

      case 'back_to_start':
        addMessage({ type: 'user', content: 'Back to start' })
        await simulateBotResponse({
          type: 'bot',
          content: 'How would you like to continue?',
          widget: {
            type: 'pills',
            data: [
              { id: 'explore', label: '🔍 Browse all industries', action: 'explore_all' },
              { id: 'guide', label: '🎯 Guide me to my industry', action: 'guide_me' },
              { id: 'search', label: '🔎 Search templates', action: 'search_templates' },
            ]
          }
        })
        break
    }
  }

  const showIndustryTemplates = async (industryId: string, industryName: string) => {
    const templates = await fetchTemplatesByIndustry(industryId)

    if (templates.length === 0) {
      // No templates found - offer alternatives
      await simulateBotResponse({
        type: 'bot',
        content: `I don't have templates specifically for "${industryName}" yet, but I have many related options. Let me show you all available templates:`,
        widget: {
          type: 'cards',
          data: industries.length > 0 ? industries : REAL_INDUSTRIES
        }
      })
    } else {
      await simulateBotResponse([
        {
          type: 'bot',
          content: `Perfect! Found ${templates.length} template(s) for ${industryName}:`,
        },
        {
          type: 'bot',
          content: '',
          widget: {
            type: 'grid',
            data: templates
          }
        }
      ])
    }
  }

  const searchAndShowTemplates = async (query: string) => {
    try {
      const response = await fetch(`${api.baseUrl}/api/templates/search?q=${query}`)
      if (response.ok) {
        const templates = await response.json()

        if (templates.length === 0) {
          // No results - offer to browse all industries
          await simulateBotResponse({
            type: 'bot',
            content: `I didn't find templates matching "${query}", but here are all our industries with great options:`,
            widget: {
              type: 'cards',
              data: industries.length > 0 ? industries : REAL_INDUSTRIES
            }
          })
        } else {
          await simulateBotResponse([
            {
              type: 'bot',
              content: `Found ${templates.length} template(s) matching "${query}":`,
            },
            {
              type: 'bot',
              content: '',
              widget: {
                type: 'grid',
                data: templates
              }
            }
          ])
        }
      } else {
        throw new Error('Search failed')
      }
    } catch (error) {
      await simulateBotResponse({
        type: 'bot',
        content: 'Let me show you all available options instead:',
        widget: {
          type: 'cards',
          data: industries.length > 0 ? industries : REAL_INDUSTRIES
        }
      })
    }
  }

  const fetchTemplatesByIndustry = async (industryId: string) => {
    try {
      const response = await fetch(`${api.baseUrl}/api/templates/industry/${industryId}`)
      if (response.ok) {
        return await response.json()
      }
    } catch (error) {
      console.log('Failed to fetch templates')
    }
    return []
  }

  return (
    <div className="fixed inset-0 flex flex-col">
      {/* Background with blur - Green theme */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-green-50">
        <div className="absolute inset-0 backdrop-blur-3xl" />
        <div className="absolute top-20 left-20 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="Merktop"
            className="h-10 w-10 rounded-xl shadow-lg"
          />
          <div>
            <h1 className="text-lg font-semibold text-gray-900">Merktop UI</h1>
            <p className="text-xs text-gray-500">AI Template Commander</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-sm text-gray-600">Online</span>
        </div>
      </header>

      {/* Chat Messages */}
      <main className="relative z-10 flex-1 overflow-y-auto px-4 pb-4">
        <div className="mx-auto max-w-3xl space-y-4 py-4">
          <AnimatePresence>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <ChatMessage message={message} />

                {message.widget && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="mt-3 ml-12"
                  >
                    {message.widget.type === 'cards' && (
                      <WidgetCards data={message.widget.data} onAction={handleWidgetAction} />
                    )}
                    {message.widget.type === 'pills' && (
                      <WidgetPills data={message.widget.data} onAction={handleWidgetAction} />
                    )}
                    {message.widget.type === 'grid' && (
                      <WidgetGrid data={message.widget.data} onAction={handleWidgetAction} />
                    )}
                    {message.widget.type === 'demo' && (
                      <DemoPreview data={message.widget.data} onAction={handleWidgetAction} />
                    )}
                    {message.widget.type === 'email' && message.widget && (
                      <EmailCapture
                        templateId={message.widget.data.id}
                        templateName={message.widget.data.name}
                        onSubmit={(email) => handleWidgetAction('email_submitted', { email, template: message.widget!.data })}
                        onSkip={() => handleWidgetAction('email_skipped', message.widget!.data)}
                      />
                    )}
                  </motion.div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-2 ml-12"
            >
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
              <span className="text-sm text-gray-500">Typing...</span>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-gray-200/50 bg-white/50 backdrop-blur-xl px-6 py-4">
        <div className="mx-auto max-w-3xl flex items-center justify-between">
          <p className="text-xs text-gray-500">
            Powered by Merktop AI
          </p>
          <button
            onClick={() => handleWidgetAction('back_to_start')}
            className="text-xs text-emerald-600 hover:text-emerald-700 font-medium"
          >
            ↩ Back to start
          </button>
        </div>
      </footer>
    </div>
  )
}
