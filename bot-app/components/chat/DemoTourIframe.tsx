'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

type TourStep = {
  element: string      // CSS selector
  title: string
  description: string
  side?: 'top' | 'bottom' | 'left' | 'right'
  align?: 'start' | 'center' | 'end'
}

type Props = {
  iframeRef: React.RefObject<HTMLIFrameElement | null>
  demoId: string
  steps: TourStep[]
  onTourReady?: () => void
  onTourComplete?: () => void
}

/**
 * DemoTourIframe - Controls driver.js tour inside an iframe
 *
 * Prerequisites:
 * The iframe must include the merktop-tour.js script:
 * <script src="https://your-cdn.com/merktop-tour.js"></script>
 *
 * This component sends postMessage commands to the iframe
 * to start/stop the driver.js tour.
 */
export function DemoTourIframe({ iframeRef, demoId, steps, onTourReady, onTourComplete }: Props) {
  const [isReady, setIsReady] = useState(false)
  const [isRunning, setIsRunning] = useState(false)

  // Listen for messages from iframe
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (!event.data || typeof event.data !== 'object') return

      const { type } = event.data

      if (type === 'merktop-tour-ready') {
        console.log('[DemoTourIframe] Tour script ready in iframe')
        setIsReady(true)
        onTourReady?.()
      }

      if (type === 'merktop-tour-complete') {
        console.log('[DemoTourIframe] Tour completed')
        setIsRunning(false)
        onTourComplete?.()
      }
    }

    window.addEventListener('message', handleMessage)
    return () => window.removeEventListener('message', handleMessage)
  }, [onTourReady, onTourComplete])

  // Start tour
  const startTour = () => {
    if (!iframeRef.current?.contentWindow) {
      console.error('[DemoTourIframe] No iframe reference')
      return
    }

    if (!isReady) {
      console.warn('[DemoTourIframe] Tour script not ready yet')
      return
    }

    iframeRef.current.contentWindow.postMessage({
      type: 'merktop-start-tour',
      demoId,
      steps
    }, '*')

    setIsRunning(true)
  }

  // Stop tour
  const stopTour = () => {
    if (!iframeRef.current?.contentWindow) return

    iframeRef.current.contentWindow.postMessage({
      type: 'merktop-stop-tour'
    }, '*')

    setIsRunning(false)
  }

  return {
    isReady,
    isRunning,
    startTour,
    stopTour
  }
}

/**
 * Predefined tour configurations for common demos
 * Add your demo-specific tours here
 */
export const demoTours: Record<string, TourStep[]> = {
  'real-estate': [
    {
      element: 'header, nav, .navbar',
      title: '🏠 Navigation',
      description: 'Use the top navigation to browse different property categories and access your account.',
      side: 'bottom'
    },
    {
      element: '.search-bar, input[type="search"], .search',
      title: '🔍 Search Properties',
      description: 'Search for properties by location, price range, or property type.',
      side: 'bottom'
    },
    {
      element: '.property-card, .listing, .card',
      title: '🏡 Property Listings',
      description: 'Click on any property card to view full details, photos, and schedule a viewing.',
      side: 'top'
    },
    {
      element: '.map, #map, .leaflet-container',
      title: '🗺️ Interactive Map',
      description: 'Explore properties on the map. Click markers to see property details.',
      side: 'left'
    }
  ],

  'b2b-lead-hunter': [
    {
      element: '.dashboard, .stats, .kpi',
      title: '📊 Dashboard Overview',
      description: 'Your key metrics at a glance: new leads, conversion rate, and projected revenue.',
      side: 'bottom'
    },
    {
      element: '.pipeline, .kanban, .board',
      title: '📋 Sales Pipeline',
      description: 'Drag and drop leads between stages to track your sales progress.',
      side: 'top'
    },
    {
      element: '.lead-card, .contact, .prospect',
      title: '👤 Lead Details',
      description: 'Click on any lead to see their full profile, interaction history, and notes.',
      side: 'right'
    }
  ],

  'ai-whatsapp-assistant': [
    {
      element: '.chat-list, .conversations, .inbox',
      title: '💬 Conversations',
      description: 'View all active WhatsApp conversations. Unread messages are highlighted.',
      side: 'right'
    },
    {
      element: '.chat-window, .messages, .thread',
      title: '📱 Chat Window',
      description: 'The AI automatically responds to customers based on your knowledge base.',
      side: 'left'
    },
    {
      element: '.ai-toggle, .bot-status, .automation',
      title: '🤖 AI Control',
      description: 'Toggle AI responses on/off. Take manual control anytime.',
      side: 'bottom'
    }
  ],

  // Add more demo tours as needed...
  'pharmacy': [
    {
      element: 'header, .top-bar',
      title: '💊 Pharmacy Dashboard',
      description: 'Welcome to the pharmacy management system.',
      side: 'bottom'
    },
    {
      element: '.products, .inventory, .medicines',
      title: '📦 Inventory',
      description: 'Browse and manage your medicine inventory.',
      side: 'top'
    },
    {
      element: '.cart, .checkout, .order',
      title: '🛒 Orders',
      description: 'Process customer orders and manage prescriptions.',
      side: 'left'
    }
  ],

  'gym': [
    {
      element: 'header, .navbar',
      title: '💪 Gym Dashboard',
      description: 'Manage memberships, classes, and trainers.',
      side: 'bottom'
    },
    {
      element: '.schedule, .calendar, .classes',
      title: '📅 Class Schedule',
      description: 'View and manage fitness class schedules.',
      side: 'top'
    },
    {
      element: '.members, .clients, .users',
      title: '👥 Members',
      description: 'Access member profiles and track their progress.',
      side: 'right'
    }
  ]
}

/**
 * Hook to use the iframe tour
 */
export function useIframeTour(
  iframeRef: React.RefObject<HTMLIFrameElement | null>,
  demoId: string
) {
  const [isReady, setIsReady] = useState(false)
  const [isRunning, setIsRunning] = useState(false)

  // Get predefined steps or empty array
  const steps = demoTours[demoId] || []

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (!event.data || typeof event.data !== 'object') return

      if (event.data.type === 'merktop-tour-ready') {
        setIsReady(true)
      }

      if (event.data.type === 'merktop-tour-complete') {
        setIsRunning(false)
      }
    }

    window.addEventListener('message', handleMessage)
    return () => window.removeEventListener('message', handleMessage)
  }, [])

  const startTour = () => {
    if (!iframeRef.current?.contentWindow || steps.length === 0) return

    iframeRef.current.contentWindow.postMessage({
      type: 'merktop-start-tour',
      demoId,
      steps
    }, '*')

    setIsRunning(true)
  }

  const stopTour = () => {
    if (!iframeRef.current?.contentWindow) return

    iframeRef.current.contentWindow.postMessage({
      type: 'merktop-stop-tour'
    }, '*')

    setIsRunning(false)
  }

  return {
    isReady,
    isRunning,
    hasTour: steps.length > 0,
    startTour,
    stopTour
  }
}
