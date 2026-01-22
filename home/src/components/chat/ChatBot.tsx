'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChatMessage } from './ChatMessage'
import { WidgetCards } from './WidgetCards'
import { WidgetPills } from './WidgetPills'
import { WidgetGrid } from './WidgetGrid'
import { DemoPreview } from './DemoPreview'
import { EmailCapture } from './EmailCapture'
import { templates, getTemplatesByIndustry, getAllIndustries } from '@/lib/templates'

type Message = {
  id: string
  type: 'bot' | 'user'
  content: string
  widget?: {
    type: 'cards' | 'pills' | 'grid' | 'demo' | 'email'
    data: any
  }
}

const initialMessages: Message[] = [
  {
    id: '1',
    type: 'bot',
    content: 'Hello! 👋 I\'m the Merktop UI assistant. I\'ll help you find the perfect template for your business.',
  },
  {
    id: '2',
    type: 'bot',
    content: 'How would you like to explore our templates?',
    widget: {
      type: 'pills',
      data: [
        { id: 'explore', label: '🔍 Explore all industries', action: 'explore_all' },
        { id: 'guide', label: '🎯 Guide me to my industry', action: 'guide_me' },
      ]
    }
  }
]

export function ChatBot() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [isTyping, setIsTyping] = useState(false)
  const [currentFlow, setCurrentFlow] = useState<'initial' | 'exploring' | 'guiding' | 'demo'>('initial')
  const messagesEndRef = useRef<HTMLDivElement>(null)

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
        addMessage({ type: 'user', content: 'I want to explore all industries' })
        setCurrentFlow('exploring')
        await simulateBotResponse([
          {
            type: 'bot',
            content: 'Excellent choice! Here are all the industries we cover:',
          },
          {
            type: 'bot',
            content: '',
            widget: {
              type: 'cards',
              data: getAllIndustries()
            }
          }
        ])
        break

      case 'guide_me':
        addMessage({ type: 'user', content: 'Help me find my industry' })
        setCurrentFlow('guiding')
        await simulateBotResponse({
          type: 'bot',
          content: 'What sector does your business mainly operate in?',
          widget: {
            type: 'pills',
            data: [
              { id: 'tech', label: '💻 Technology', action: 'sector_tech' },
              { id: 'services', label: '🏢 Services', action: 'sector_services' },
              { id: 'retail', label: '🛒 Retail/Sales', action: 'sector_retail' },
              { id: 'other', label: '🔧 Other', action: 'sector_other' },
            ]
          }
        })
        break

      case 'sector_tech':
        addMessage({ type: 'user', content: 'Technology' })
        await simulateBotResponse({
          type: 'bot',
          content: 'What type of technology solution do you need?',
          widget: {
            type: 'pills',
            data: [
              { id: 'ai', label: '🤖 AI/Chatbots', action: 'show_ai' },
              { id: 'saas', label: '📊 SaaS/Dashboard', action: 'show_saas' },
              { id: 'automation', label: '⚡ Automation', action: 'show_automation' },
            ]
          }
        })
        break

      case 'sector_services':
        addMessage({ type: 'user', content: 'Services' })
        await simulateBotResponse({
          type: 'bot',
          content: 'What type of services do you offer?',
          widget: {
            type: 'pills',
            data: [
              { id: 'legal', label: '⚖️ Legal', action: 'show_legal' },
              { id: 'consulting', label: '💼 Consulting', action: 'show_consulting' },
              { id: 'hr', label: '👥 Human Resources', action: 'show_hr' },
              { id: 'finance', label: '💰 Finance', action: 'show_finance' },
            ]
          }
        })
        break

      case 'sector_retail':
        addMessage({ type: 'user', content: 'Retail/Sales' })
        await simulateBotResponse({
          type: 'bot',
          content: 'What aspect of your business needs improvement?',
          widget: {
            type: 'pills',
            data: [
              { id: 'ecommerce', label: '🛍️ E-commerce', action: 'show_ecommerce' },
              { id: 'crm', label: '📈 CRM/Sales', action: 'show_crm' },
              { id: 'leads', label: '🎯 Lead Generation', action: 'show_leads' },
            ]
          }
        })
        break

      case 'sector_other':
        addMessage({ type: 'user', content: 'Other sector' })
        await simulateBotResponse({
          type: 'bot',
          content: 'Tell me more about your business. What industry or area interests you?',
          widget: {
            type: 'cards',
            data: getAllIndustries()
          }
        })
        break

      case 'show_ai':
      case 'show_saas':
      case 'show_automation':
      case 'show_legal':
      case 'show_consulting':
      case 'show_hr':
      case 'show_finance':
      case 'show_ecommerce':
      case 'show_crm':
      case 'show_leads':
        const industryMap: Record<string, string> = {
          'show_ai': 'ai',
          'show_saas': 'analytics',
          'show_automation': 'automation',
          'show_legal': 'legal',
          'show_consulting': 'scheduling',
          'show_hr': 'hr',
          'show_finance': 'finance',
          'show_ecommerce': 'ecommerce',
          'show_crm': 'crm',
          'show_leads': 'lead generation',
        }
        const industry = industryMap[action]
        const matchedTemplates = getTemplatesByIndustry(industry)

        addMessage({ type: 'user', content: `Show ${industry}` })
        setCurrentFlow('demo')

        await simulateBotResponse([
          {
            type: 'bot',
            content: `Perfect! I found ${matchedTemplates.length} template(s) for you:`,
          },
          {
            type: 'bot',
            content: '',
            widget: {
              type: 'grid',
              data: matchedTemplates
            }
          }
        ])
        break

      case 'select_industry':
        const selectedTemplates = getTemplatesByIndustry(data.industry)
        addMessage({ type: 'user', content: `View ${data.name}` })
        setCurrentFlow('demo')

        await simulateBotResponse([
          {
            type: 'bot',
            content: `Here are the templates for ${data.name}:`,
          },
          {
            type: 'bot',
            content: '',
            widget: {
              type: 'grid',
              data: selectedTemplates
            }
          }
        ])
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
          content: 'No problem! Here\'s the demo:',
          widget: {
            type: 'demo',
            data: data
          }
        })
        break

      case 'back_to_start':
        addMessage({ type: 'user', content: 'Back to start' })
        setCurrentFlow('initial')
        await simulateBotResponse({
          type: 'bot',
          content: 'How would you like to continue?',
          widget: {
            type: 'pills',
            data: [
              { id: 'explore', label: '🔍 Explore all industries', action: 'explore_all' },
              { id: 'guide', label: '🎯 Guide me to my industry', action: 'guide_me' },
            ]
          }
        })
        break
    }
  }

  return (
    <div className="fixed inset-0 flex flex-col">
      {/* Background with blur */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="absolute inset-0 backdrop-blur-3xl" />
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg">
            <span className="text-lg font-bold text-white">M</span>
          </div>
          <div>
            <h1 className="text-lg font-semibold text-gray-900">Merktop UI</h1>
            <p className="text-xs text-gray-500">AI Template Assistant</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-green-400 animate-pulse" />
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
            className="text-xs text-blue-600 hover:text-blue-700 font-medium"
          >
            ↩ Back to start
          </button>
        </div>
      </footer>
    </div>
  )
}
