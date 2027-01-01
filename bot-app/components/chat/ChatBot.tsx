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
import {
  useIsChatGptApp,
  useWidgetProps,
  useWidgetState,
  useMaxHeight,
  useDisplayMode,
  useSendMessage,
  useOpenExternal,
  useRequestDisplayMode,
} from '@/app/hooks'

type Message = {
  id: string
  type: 'bot' | 'user'
  content: string
  widget?: {
    type: 'cards' | 'pills' | 'grid' | 'demo' | 'email'
    data: any
  }
}

// Widget props received from ChatGPT MCP tool
type WidgetPropsFromChatGPT = {
  industries?: Array<{ id: string; name: string; icon: string }>
  selectedIndustry?: string | null
  templates?: typeof templates
}

// Widget state that persists across sessions
type ChatWidgetState = {
  messages: Message[]
  currentFlow: 'initial' | 'exploring' | 'guiding' | 'demo'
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
  // ChatGPT SDK hooks
  const isChatGptApp = useIsChatGptApp()
  const widgetProps = useWidgetProps<WidgetPropsFromChatGPT>({})
  const [widgetState, setWidgetState] = useWidgetState<ChatWidgetState>({
    messages: initialMessages,
    currentFlow: 'initial',
  })
  const maxHeight = useMaxHeight()
  const displayMode = useDisplayMode()
  const sendMessage = useSendMessage()
  const openExternal = useOpenExternal()
  const requestDisplayMode = useRequestDisplayMode()

  // Use widget state if in ChatGPT, otherwise use local state
  const [messages, setMessages] = useState<Message[]>(
    widgetState?.messages ?? initialMessages
  )
  const [isTyping, setIsTyping] = useState(false)
  const [currentFlow, setCurrentFlow] = useState<'initial' | 'exploring' | 'guiding' | 'demo'>(
    widgetState?.currentFlow ?? 'initial'
  )
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Sync state to ChatGPT widget state
  useEffect(() => {
    if (isChatGptApp) {
      setWidgetState({ messages, currentFlow })
    }
  }, [messages, currentFlow, isChatGptApp, setWidgetState])

  // Handle initial props from ChatGPT (e.g., pre-selected industry)
  useEffect(() => {
    if (widgetProps?.selectedIndustry && widgetProps.selectedIndustry !== currentFlow) {
      const matchedTemplates = getTemplatesByIndustry(widgetProps.selectedIndustry)
      if (matchedTemplates.length > 0) {
        setMessages(prev => [
          ...prev,
          {
            id: Date.now().toString(),
            type: 'bot',
            content: `Here are ${matchedTemplates.length} templates for ${widgetProps.selectedIndustry}:`,
            widget: { type: 'grid', data: matchedTemplates }
          }
        ])
        setCurrentFlow('demo')
      }
    }
  }, [widgetProps?.selectedIndustry])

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
              { id: 'health', label: '🏥 Health', action: 'sector_health' },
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
              { id: 'saas', label: '💻 SaaS/Software', action: 'show_saas' },
              { id: 'tech', label: '⚡ Technology', action: 'show_tech' },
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
              { id: 'finance', label: '💰 Finance/Insurance', action: 'show_finance' },
              { id: 'home', label: '🏠 Home Services', action: 'show_home_services' },
              { id: 'creative', label: '🎨 Creative/Events', action: 'show_creative' },
            ]
          }
        })
        break

      case 'sector_retail':
        addMessage({ type: 'user', content: 'Retail/Sales' })
        await simulateBotResponse({
          type: 'bot',
          content: 'What type of retail business?',
          widget: {
            type: 'pills',
            data: [
              { id: 'ecommerce', label: '🛒 E-commerce', action: 'show_ecommerce' },
              { id: 'beauty', label: '💇 Beauty/Wellness', action: 'show_beauty' },
              { id: 'automotive', label: '🚗 Automotive', action: 'show_automotive' },
              { id: 'fitness', label: '🏋️ Fitness/Sports', action: 'show_fitness' },
            ]
          }
        })
        break

      case 'sector_health':
        addMessage({ type: 'user', content: 'Health' })
        await simulateBotResponse({
          type: 'bot',
          content: 'What type of health business?',
          widget: {
            type: 'pills',
            data: [
              { id: 'health', label: '🏥 Medical/Pharmacy', action: 'show_health' },
              { id: 'beauty', label: '💇 Beauty/Spa', action: 'show_beauty' },
              { id: 'fitness', label: '🏋️ Fitness/Gym', action: 'show_fitness' },
            ]
          }
        })
        break

      case 'show_ai':
      case 'show_saas':
      case 'show_tech':
      case 'show_legal':
      case 'show_finance':
      case 'show_home_services':
      case 'show_creative':
      case 'show_ecommerce':
      case 'show_beauty':
      case 'show_automotive':
      case 'show_fitness':
      case 'show_health':
      case 'show_real_estate':
      case 'show_entertainment':
        const industryMap: Record<string, string> = {
          'show_ai': 'ai',
          'show_saas': 'saas',
          'show_tech': 'tech',
          'show_legal': 'legal',
          'show_finance': 'finance',
          'show_home_services': 'home services',
          'show_creative': 'creative',
          'show_ecommerce': 'ecommerce',
          'show_beauty': 'beauty',
          'show_automotive': 'automotive',
          'show_fitness': 'fitness',
          'show_health': 'health',
          'show_real_estate': 'real estate',
          'show_entertainment': 'entertainment',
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
        if (!data?.industry) {
          console.error('select_industry: missing industry data')
          break
        }
        const selectedTemplates = getTemplatesByIndustry(data.industry)
        addMessage({ type: 'user', content: `View ${data.name || data.industry}` })
        setCurrentFlow('demo')

        await simulateBotResponse([
          {
            type: 'bot',
            content: `Here are the templates for ${data.name || data.industry}:`,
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
        // Notify ChatGPT about template selection
        if (isChatGptApp) {
          sendMessage(`User selected template: ${data.name} (${data.id})`)
        }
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

  // Handle external link clicks
  const handleExternalLink = (href: string) => {
    if (isChatGptApp) {
      openExternal(href)
    } else {
      window.open(href, '_blank', 'noopener,noreferrer')
    }
  }

  // Handle fullscreen toggle
  const handleFullscreenToggle = async () => {
    if (displayMode === 'fullscreen') {
      await requestDisplayMode('inline')
    } else {
      await requestDisplayMode('fullscreen')
    }
  }

  // Check URL params for initial action (from ChatGPT widget)
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const initialAction = urlParams.get('action')

    if (initialAction) {
      console.log('[Merktop Bot] Initial action from URL:', initialAction)
      // Small delay to ensure component is fully mounted
      const timer = setTimeout(() => {
        handleWidgetAction(initialAction)
      }, 500)
      return () => clearTimeout(timer)
    }
  }, []) // Run only once on mount

  // Listen for postMessage commands from parent (ChatGPT widget)
  useEffect(() => {
    const handlePostMessage = (event: MessageEvent) => {
      // Accept messages from ChatGPT domains or any parent
      const allowedOrigins = [
        'https://chatgpt.com',
        'https://chat.openai.com',
        window.location.origin,
      ]

      // For embedded iframes, also accept messages from parent
      const isFromParent = event.source === window.parent
      const isAllowedOrigin = allowedOrigins.some(origin =>
        event.origin.includes(origin.replace('https://', ''))
      )

      if (!isFromParent && !isAllowedOrigin) {
        return
      }

      const { type, action, data } = event.data || {}

      if (type === 'merktop_command') {
        console.log('[Merktop Bot] Received command:', action, data)

        // Execute the action
        handleWidgetAction(action, data)

        // Send acknowledgment back
        if (event.source && typeof (event.source as Window).postMessage === 'function') {
          (event.source as Window).postMessage({
            type: 'merktop_response',
            action,
            status: 'executed',
            timestamp: Date.now()
          }, event.origin)
        }
      }
    }

    window.addEventListener('message', handlePostMessage)

    // Notify parent that bot is ready to receive commands
    if (window.parent !== window) {
      window.parent.postMessage({
        type: 'merktop_ready',
        availableActions: [
          'explore_all',
          'guide_me',
          'sector_tech',
          'sector_services',
          'sector_retail',
          'sector_health',
          'show_ai',
          'show_saas',
          'show_tech',
          'show_legal',
          'show_finance',
          'show_home_services',
          'show_creative',
          'show_ecommerce',
          'show_beauty',
          'show_automotive',
          'show_fitness',
          'show_health',
          'show_real_estate',
          'show_entertainment',
          'back_to_start'
        ]
      }, '*')
    }

    return () => {
      window.removeEventListener('message', handlePostMessage)
    }
  }, [handleWidgetAction])

  return (
    <div
      className="fixed inset-0 flex flex-col safe-area-inset-top safe-area-inset-bottom"
      style={{
        maxHeight: maxHeight ? `${maxHeight}px` : undefined,
        height: displayMode === 'fullscreen' ? (maxHeight ? `${maxHeight}px` : '100vh') : undefined,
      }}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/background.png)' }}
      >
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Fullscreen toggle button (only in ChatGPT) */}
      {isChatGptApp && displayMode !== 'fullscreen' && (
        <button
          aria-label="Enter fullscreen"
          className="fixed top-4 right-4 z-50 rounded-full bg-white/90 text-slate-700 shadow-lg p-2.5 hover:bg-white transition-colors cursor-pointer"
          onClick={handleFullscreenToggle}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
          </svg>
        </button>
      )}

      {/* Header - Mobile optimized */}
      <header data-tour="chat-header" className="relative z-10 flex items-center justify-between px-3 sm:px-6 py-3 sm:py-4">
        <button onClick={() => handleExternalLink('https://merktop.com')} className="flex items-center gap-2 sm:gap-3 hover:opacity-80 transition-opacity">
          <img
            src="/logo.png"
            alt="Merktop"
            className="h-8 w-8 sm:h-10 sm:w-10 rounded-xl shadow-lg object-contain"
          />
          <div>
            <h1 className="text-base sm:text-lg font-semibold text-white">Merktop</h1>
            <p className="text-[10px] sm:text-xs text-white/70">AI Template Assistant</p>
          </div>
        </button>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="flex h-2 w-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs sm:text-sm text-white">Online</span>
        </div>
      </header>

      {/* Chat Messages - Mobile optimized */}
      <main data-tour="chat-messages" className="relative z-10 flex-1 overflow-y-auto px-2 sm:px-4 pb-4 hide-scrollbar">
        <div className="mx-auto max-w-3xl space-y-3 sm:space-y-4 py-2 sm:py-4">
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
                    className="mt-2 sm:mt-3 ml-0 sm:ml-12"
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
              className="flex items-center gap-2 ml-0 sm:ml-12"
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

      {/* Footer - Mobile optimized */}
      <footer className="relative z-10 border-t border-gray-200/50 bg-white/50 backdrop-blur-xl px-3 sm:px-6 py-3 sm:py-4">
        <div className="mx-auto max-w-3xl flex items-center justify-between">
          <button
            onClick={() => handleExternalLink('https://merktopai.com')}
            className="text-[10px] sm:text-xs text-black hover:text-gray-700 transition-colors"
          >
            Powered by <span className="font-semibold">Merktop AI</span>
          </button>
          <button
            onClick={() => handleWidgetAction('back_to_start')}
            className="text-[10px] sm:text-xs text-blue-600 hover:text-blue-700 font-medium px-2 py-1"
          >
            ↩ Back to start
          </button>
        </div>
      </footer>
    </div>
  )
}
