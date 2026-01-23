'use client'

import { useEffect } from 'react'
import Script from 'next/script'

/**
 * MerktopTour - Enables guided tours via postMessage from parent iframe
 *
 * Add this component to your layout.tsx to enable tours:
 *
 * import { MerktopTour } from '@/components/MerktopTour'
 *
 * <body>
 *   {children}
 *   <MerktopTour />
 * </body>
 */
export function MerktopTour() {
  useEffect(() => {
    // Only run in iframe context
    if (window === window.parent) {
      return
    }

    // Inject custom Merktop styles
    const styleEl = document.createElement('style')
    styleEl.textContent = `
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
    `
    document.head.appendChild(styleEl)

    // Tour driver instance
    let tourDriver: any = null

    // Handle messages from parent
    const handleMessage = async (event: MessageEvent) => {
      if (!event.data || typeof event.data !== 'object') return

      const { type, steps, demoId } = event.data

      if (type === 'merktop-start-tour' && Array.isArray(steps)) {
        // Dynamically import driver.js
        const { driver } = await import('driver.js')
        await import('driver.js/dist/driver.css')

        if (tourDriver) {
          tourDriver.destroy()
        }

        tourDriver = driver({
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
          doneBtnText: 'Done!',
          onDestroyed: () => {
            window.parent.postMessage({
              type: 'merktop-tour-complete',
              demoId
            }, '*')
          },
          steps: steps.map((step: any) => ({
            element: step.element,
            popover: {
              title: step.title,
              description: step.description,
              side: step.side || 'bottom',
              align: step.align || 'center'
            }
          }))
        })

        tourDriver.drive()
      }

      if (type === 'merktop-stop-tour') {
        if (tourDriver) {
          tourDriver.destroy()
          tourDriver = null
        }
      }
    }

    window.addEventListener('message', handleMessage)

    // Notify parent that tour script is ready
    window.parent.postMessage({
      type: 'merktop-tour-ready',
      url: window.location.href
    }, '*')

    return () => {
      window.removeEventListener('message', handleMessage)
      if (tourDriver) {
        tourDriver.destroy()
      }
    }
  }, [])

  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/driver.js@1.3.1/dist/driver.css" />
    </>
  )
}
