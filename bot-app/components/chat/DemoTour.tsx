'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { demoKnowledge, DemoGuideStep } from '@/lib/demo-knowledge'

type Props = {
  demoId: string
  isActive: boolean
  onClose: () => void
  onComplete?: () => void
}

export function DemoTour({ demoId, isActive, onClose, onComplete }: Props) {
  const [currentStep, setCurrentStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  // Get demo knowledge
  const knowledge = demoKnowledge[demoId]
  const steps = knowledge?.demoGuide?.steps || []
  const currentStepData = steps[currentStep]

  // Reset when demoId changes
  useEffect(() => {
    setCurrentStep(0)
    setIsPlaying(false)
  }, [demoId])

  // Auto-start when active
  useEffect(() => {
    if (isActive && steps.length > 0) {
      setIsPlaying(true)
    }
  }, [isActive, steps.length])

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1)
    } else {
      // Tour completed
      setIsPlaying(false)
      onComplete?.()
      onClose()
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1)
    }
  }

  const skipTour = () => {
    setIsPlaying(false)
    onClose()
  }

  if (!isActive || !isPlaying || !currentStepData) return null

  const overlay = currentStepData.overlay

  return (
    <div className="absolute inset-0 pointer-events-none z-30">
      {/* Semi-transparent overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Spotlight cutout */}
      {overlay && (
        <motion.div
          key={`spotlight-${currentStep}`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute"
          style={{
            left: `${overlay.x}%`,
            top: `${overlay.y}%`,
            transform: 'translate(-50%, -50%)',
            width: overlay.width ? `${overlay.width}%` : '120px',
            height: overlay.height ? `${overlay.height}%` : '60px',
            boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.5)',
            borderRadius: '16px',
          }}
        >
          {/* Pulsing border animation */}
          <motion.div
            animate={{
              boxShadow: [
                '0 0 0 0 rgba(59, 130, 246, 0.7)',
                '0 0 0 12px rgba(59, 130, 246, 0)',
              ],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeOut',
            }}
            className="absolute inset-0 rounded-2xl border-3 border-blue-500"
          />

          {/* Inner glow */}
          <div className="absolute inset-0 rounded-2xl bg-blue-500/10" />
        </motion.div>
      )}

      {/* Animated pointer arrow */}
      {overlay && (
        <motion.div
          key={`arrow-${currentStep}`}
          initial={{ opacity: 0, y: -20 }}
          animate={{
            opacity: 1,
            y: [0, -10, 0],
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
            left: `${overlay.x}%`,
            top: `${(overlay.y || 30) - 12}%`,
            transform: 'translate(-50%, -100%)',
          }}
        >
          <svg
            className="w-10 h-10 text-blue-500 drop-shadow-lg filter drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2L6 8h4v8h4V8h4L12 2z" transform="rotate(180 12 12)" />
          </svg>
        </motion.div>
      )}

      {/* Tour popover card - driver.js style */}
      <motion.div
        key={`popover-${currentStep}`}
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="absolute pointer-events-auto"
        style={{
          left: '50%',
          bottom: '80px',
          transform: 'translateX(-50%)',
          width: 'min(400px, calc(100% - 32px))',
        }}
      >
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl shadow-2xl border border-white/10 overflow-hidden">
          {/* Progress bar */}
          <div className="h-1 bg-slate-700">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
              initial={{ width: 0 }}
              animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>

          {/* Content */}
          <div className="p-5">
            {/* Header */}
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                {overlay?.type === 'click' && (
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                  </svg>
                )}
                {overlay?.type === 'view' && (
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
                {overlay?.type === 'scroll' && (
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                )}
                {overlay?.type === 'type' && (
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                )}
                {overlay?.type === 'drag' && (
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                  </svg>
                )}
              </div>
              <div className="flex-1">
                <p className="text-xs text-blue-400 font-medium uppercase tracking-wide">
                  {overlay?.type === 'click' && 'Click here'}
                  {overlay?.type === 'view' && 'Take a look'}
                  {overlay?.type === 'scroll' && 'Scroll down'}
                  {overlay?.type === 'type' && 'Type here'}
                  {overlay?.type === 'drag' && 'Drag this'}
                </p>
                <h3 className="text-lg font-semibold text-white">
                  {overlay?.label || currentStepData.target}
                </h3>
              </div>
              <span className="text-sm text-slate-400">
                {currentStep + 1}/{steps.length}
              </span>
            </div>

            {/* Description */}
            <p className="text-slate-300 text-sm leading-relaxed mb-4">
              {overlay?.description || currentStepData.description}
            </p>

            {/* Navigation buttons */}
            <div className="flex items-center justify-between gap-3">
              <button
                onClick={skipTour}
                className="text-sm text-slate-400 hover:text-white transition-colors"
              >
                Skip tour
              </button>

              <div className="flex items-center gap-2">
                {currentStep > 0 && (
                  <button
                    onClick={prevStep}
                    className="px-4 py-2 rounded-xl bg-slate-700 text-white text-sm font-medium
                               hover:bg-slate-600 transition-colors flex items-center gap-1"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Back
                  </button>
                )}
                <button
                  onClick={nextStep}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-medium
                             hover:shadow-lg hover:shadow-purple-500/25 transition-all flex items-center gap-1"
                >
                  {currentStep === steps.length - 1 ? (
                    <>
                      Done
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </>
                  ) : (
                    <>
                      Next
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
