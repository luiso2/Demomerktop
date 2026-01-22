'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'

export type OverlayStep = {
  // Position as percentage of iframe (0-100)
  x: number
  y: number
  // Size of highlight area
  width?: number
  height?: number
  // Visual style
  type: 'click' | 'scroll' | 'view' | 'type' | 'drag'
  // Direction of arrow
  arrowDirection?: 'top' | 'bottom' | 'left' | 'right'
  // Text to show
  label: string
  // Detailed description (AI narration)
  description: string
}

type Props = {
  step: OverlayStep | null
  isActive: boolean
  onStepComplete?: () => void
}

export function DemoOverlay({ step, isActive }: Props) {
  // Reset animation on step change
  useEffect(() => {
    if (!isActive || !step) return
    // Trigger animations when step changes
  }, [isActive, step])

  if (!isActive || !step) return null

  const getIcon = () => {
    switch (step.type) {
      case 'click':
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
          </svg>
        )
      case 'scroll':
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        )
      case 'type':
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        )
      case 'drag':
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
          </svg>
        )
      default:
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
        )
    }
  }

  const getArrowRotation = () => {
    switch (step.arrowDirection) {
      case 'top': return 'rotate-0'
      case 'bottom': return 'rotate-180'
      case 'left': return '-rotate-90'
      case 'right': return 'rotate-90'
      default: return 'rotate-0'
    }
  }

  return (
    <div className="absolute inset-0 pointer-events-none z-20">
      {/* Dark overlay with spotlight cutout */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Spotlight area - clear zone */}
      <motion.div
        key={`spotlight-${step.x}-${step.y}`}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="absolute"
        style={{
          left: `${step.x}%`,
          top: `${step.y}%`,
          transform: 'translate(-50%, -50%)',
          width: step.width ? `${step.width}%` : '120px',
          height: step.height ? `${step.height}%` : '60px',
          boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.4)',
          borderRadius: '12px',
        }}
      >
        {/* Pulsing border */}
        <motion.div
          animate={{
            boxShadow: [
              '0 0 0 0 rgba(16, 185, 129, 0.7)',
              '0 0 0 10px rgba(16, 185, 129, 0)',
            ],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeOut',
          }}
          className="absolute inset-0 rounded-xl border-2 border-emerald-400"
        />

        {/* Inner glow */}
        <div className="absolute inset-0 rounded-xl bg-emerald-400/10" />
      </motion.div>

      {/* Animated arrow pointing to the element */}
      <motion.div
        key={`arrow-${step.x}-${step.y}`}
        initial={{ opacity: 0, y: -20 }}
        animate={{
          opacity: 1,
          y: [0, -8, 0],
        }}
        transition={{
          y: {
            duration: 1,
            repeat: Infinity,
            ease: 'easeInOut',
          }
        }}
        className="absolute"
        style={{
          left: `${step.x}%`,
          top: `${step.y - 8}%`,
          transform: 'translate(-50%, -100%)',
        }}
      >
        <div className={`flex flex-col items-center ${getArrowRotation()}`}>
          {/* Arrow SVG */}
          <svg
            className="w-8 h-8 text-emerald-400 drop-shadow-lg"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2L6 8h4v8h4V8h4L12 2z" transform="rotate(180 12 12)" />
          </svg>
        </div>
      </motion.div>

      {/* Label card */}
      <motion.div
        key={`label-${step.x}-${step.y}`}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="absolute pointer-events-auto"
        style={{
          left: `${Math.min(Math.max(step.x, 20), 80)}%`,
          top: `${Math.min(step.y + 12, 75)}%`,
          transform: 'translateX(-50%)',
        }}
      >
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-4 max-w-xs">
          {/* Header with icon */}
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center text-white">
              {getIcon()}
            </div>
            <div>
              <span className="text-xs text-emerald-600 font-medium uppercase tracking-wide">
                {step.type === 'click' && 'Haz click'}
                {step.type === 'scroll' && 'Desplázate'}
                {step.type === 'view' && 'Observa'}
                {step.type === 'type' && 'Escribe'}
                {step.type === 'drag' && 'Arrastra'}
              </span>
              <h4 className="font-semibold text-gray-900">{step.label}</h4>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-gray-600 leading-relaxed">
            {step.description}
          </p>

          {/* Action hint */}
          {step.type === 'click' && (
            <div className="mt-3 flex items-center gap-2 text-xs text-gray-400">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center"
              >
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
              </motion.div>
              <span>Haz click en el área resaltada para continuar</span>
            </div>
          )}

          {step.type === 'scroll' && (
            <div className="mt-3 flex items-center gap-2 text-xs text-gray-400">
              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </motion.div>
              <span>Desplázate hacia abajo para continuar</span>
            </div>
          )}

          {step.type === 'view' && (
            <div className="mt-3 flex items-center gap-2 text-xs text-gray-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Tómate un momento para observar</span>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}

// Predefined overlay positions for common UI patterns
export const commonPositions = {
  // Navigation
  topNav: { x: 50, y: 5, width: 80, height: 8 },
  sidebar: { x: 12, y: 50, width: 20, height: 80 },
  sidebarTop: { x: 12, y: 15, width: 20, height: 10 },

  // Main content areas
  mainContent: { x: 60, y: 50, width: 70, height: 80 },
  hero: { x: 50, y: 30, width: 80, height: 40 },

  // Buttons (typical positions)
  topRightButton: { x: 90, y: 8, width: 15, height: 6 },
  topLeftButton: { x: 15, y: 8, width: 15, height: 6 },
  primaryCTA: { x: 50, y: 70, width: 20, height: 8 },

  // Cards and lists
  firstCard: { x: 30, y: 35, width: 25, height: 20 },
  secondCard: { x: 60, y: 35, width: 25, height: 20 },
  listFirstItem: { x: 50, y: 25, width: 70, height: 10 },

  // Forms
  searchBar: { x: 50, y: 12, width: 40, height: 6 },
  formField: { x: 50, y: 40, width: 50, height: 8 },

  // Charts and data
  mainChart: { x: 50, y: 45, width: 60, height: 35 },
  statsCards: { x: 50, y: 20, width: 80, height: 15 },

  // Tables
  tableHeader: { x: 50, y: 25, width: 80, height: 8 },
  tableFirstRow: { x: 50, y: 35, width: 80, height: 8 },
}
