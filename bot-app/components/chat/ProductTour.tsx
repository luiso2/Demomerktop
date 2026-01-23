'use client'

import { useEffect, useState } from 'react'
import { driver, Driver } from 'driver.js'
import 'driver.js/dist/driver.css'

type Props = {
  onComplete?: () => void
  autoStart?: boolean
}

export function ProductTour({ onComplete, autoStart = true }: Props) {
  const [tourDriver, setTourDriver] = useState<Driver | null>(null)
  const [hasSeenTour, setHasSeenTour] = useState(false)

  useEffect(() => {
    // Check if user has seen the tour
    const seen = localStorage.getItem('merktop-tour-completed')
    if (seen) {
      setHasSeenTour(true)
      return
    }

    const driverObj = driver({
      showProgress: true,
      animate: true,
      allowClose: true,
      overlayOpacity: 0.75,
      stagePadding: 10,
      stageRadius: 10,
      popoverClass: 'merktop-tour-popover',
      progressText: '{{current}} of {{total}}',
      nextBtnText: 'Next →',
      prevBtnText: '← Back',
      doneBtnText: 'Got it!',
      onDestroyed: () => {
        localStorage.setItem('merktop-tour-completed', 'true')
        setHasSeenTour(true)
        onComplete?.()
      },
      steps: [
        {
          popover: {
            title: '🎨 Welcome to Merktop Templates',
            description: 'Explore our collection of 67+ ready-to-use templates across 14 industries. Let me show you around!',
            side: 'bottom',
            align: 'center'
          }
        },
        {
          popover: {
            title: '🤖 AI-Powered Chatbots',
            description: 'Custom GPT assistants for mattress stores, pet shops, towing services, and more. Ready to deploy on ChatGPT.',
            side: 'bottom',
            align: 'center'
          }
        },
        {
          popover: {
            title: '💻 SaaS & Software Platforms',
            description: 'Complete admin dashboards, marketplaces, CRM systems, and business analytics. Built with modern tech stack.',
            side: 'bottom',
            align: 'center'
          }
        },
        {
          popover: {
            title: '🛒 E-commerce Solutions',
            description: 'Online stores for fashion, jewelry, food delivery, and specialty shops. Full checkout and inventory management.',
            side: 'bottom',
            align: 'center'
          }
        },
        {
          popover: {
            title: '🏥 Health & Beauty',
            description: 'Pharmacies, dental clinics, spas, salons, and fitness centers. Appointment booking and service catalogs included.',
            side: 'bottom',
            align: 'center'
          }
        },
        {
          popover: {
            title: '🏠 Professional Services',
            description: 'Templates for electricians, plumbers, lawyers, insurance agencies, real estate, and more. Lead capture built-in.',
            side: 'bottom',
            align: 'center'
          }
        },
        {
          element: '[data-tour="action-pills"]',
          popover: {
            title: '🎯 Find Your Template',
            description: 'Choose your industry or explore all templates. Each one includes live preview and instant demo access.',
            side: 'top',
            align: 'center'
          }
        },
        {
          popover: {
            title: '🚀 Ready to Explore!',
            description: 'Browse by industry, view live demos, and find the perfect template for your business. Let\'s get started!',
            side: 'bottom',
            align: 'center'
          }
        }
      ]
    })

    setTourDriver(driverObj)

    // Auto-start tour after a small delay
    if (autoStart && !seen) {
      setTimeout(() => {
        driverObj.drive()
      }, 1500)
    }

    return () => {
      driverObj.destroy()
    }
  }, [autoStart, onComplete])

  const startTour = () => {
    if (tourDriver) {
      tourDriver.drive()
    }
  }

  // Button to restart tour
  if (hasSeenTour) {
    return (
      <button
        onClick={() => {
          localStorage.removeItem('merktop-tour-completed')
          setHasSeenTour(false)
          setTimeout(startTour, 100)
        }}
        className="fixed bottom-20 right-4 z-50 p-3 rounded-full bg-gradient-to-r from-blue-600 to-purple-600
                   text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200
                   flex items-center gap-2 group"
        title="View template tour"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span className="max-w-0 overflow-hidden group-hover:max-w-[100px] transition-all duration-300 whitespace-nowrap text-sm font-medium">
          Templates
        </span>
      </button>
    )
  }

  return null
}

// Custom styles for the tour popover
export function ProductTourStyles() {
  return (
    <style jsx global>{`
      .merktop-tour-popover {
        background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%) !important;
        border: 1px solid rgba(255, 255, 255, 0.1) !important;
        border-radius: 16px !important;
        box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5) !important;
      }

      .merktop-tour-popover .driver-popover-title {
        font-size: 1.25rem !important;
        font-weight: 700 !important;
        color: white !important;
        margin-bottom: 0.5rem !important;
      }

      .merktop-tour-popover .driver-popover-description {
        color: rgba(255, 255, 255, 0.8) !important;
        font-size: 0.95rem !important;
        line-height: 1.6 !important;
      }

      .merktop-tour-popover .driver-popover-progress-text {
        color: rgba(255, 255, 255, 0.5) !important;
        font-size: 0.75rem !important;
      }

      .merktop-tour-popover .driver-popover-navigation-btns {
        gap: 0.5rem !important;
      }

      .merktop-tour-popover .driver-popover-next-btn,
      .merktop-tour-popover .driver-popover-prev-btn {
        background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%) !important;
        border: none !important;
        border-radius: 10px !important;
        padding: 0.6rem 1.2rem !important;
        font-weight: 600 !important;
        color: white !important;
        transition: all 0.2s !important;
      }

      .merktop-tour-popover .driver-popover-prev-btn {
        background: rgba(255, 255, 255, 0.1) !important;
      }

      .merktop-tour-popover .driver-popover-next-btn:hover,
      .merktop-tour-popover .driver-popover-prev-btn:hover {
        transform: scale(1.02) !important;
        box-shadow: 0 4px 15px rgba(59, 130, 246, 0.4) !important;
      }

      .merktop-tour-popover .driver-popover-close-btn {
        color: rgba(255, 255, 255, 0.6) !important;
      }

      .merktop-tour-popover .driver-popover-close-btn:hover {
        color: white !important;
      }

      .merktop-tour-popover .driver-popover-arrow-side-left,
      .merktop-tour-popover .driver-popover-arrow-side-right,
      .merktop-tour-popover .driver-popover-arrow-side-top,
      .merktop-tour-popover .driver-popover-arrow-side-bottom {
        border-color: #1e293b !important;
      }
    `}</style>
  )
}
