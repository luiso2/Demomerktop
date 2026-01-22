'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getDemoKnowledge, DemoGuideStep } from '../../lib/demo-knowledge'
import { DemoOverlay, OverlayStep } from './DemoOverlay'
import { api } from '../../lib/api'

type TemplateData = {
  id: string
  name: string
  url: string
  description: string
  features?: string[]
}

type Props = {
  data: TemplateData
  onAction: (action: string, data?: any) => void
}

// Generate dynamic guide steps from template features (fallback)
function generateDynamicSteps(template: TemplateData): DemoGuideStep[] {
  const features = template.features || []

  const steps: DemoGuideStep[] = [
    {
      action: 'view',
      target: 'Overview',
      description: `Welcome to ${template.name}. ${template.description}`,
      overlay: {
        x: 50, y: 40, width: 80, height: 60,
        type: 'view',
        label: 'Overview',
        description: `This is ${template.name}. Take a moment to explore the interface.`,
        arrowDirection: 'top'
      }
    }
  ]

  features.slice(0, 4).forEach((feature, index) => {
    // Distribute features across different positions
    const positions = [
      { x: 30, y: 35 }, // top-left
      { x: 70, y: 35 }, // top-right
      { x: 30, y: 65 }, // bottom-left
      { x: 70, y: 65 }, // bottom-right
    ]
    const pos = positions[index % 4]

    steps.push({
      action: 'explore',
      target: feature,
      description: `Let's explore the ${feature} functionality.`,
      overlay: {
        x: pos.x, y: pos.y, width: 30, height: 25,
        type: 'click',
        label: feature,
        description: `Explore the ${feature} feature in this area.`,
        arrowDirection: 'top'
      }
    })
  })

  steps.push({
    action: 'complete',
    target: 'Summary',
    description: `That covers the main features of ${template.name}. Feel free to explore more on your own!`,
    overlay: {
      x: 50, y: 50, width: 60, height: 40,
      type: 'view',
      label: 'Tour Complete',
      description: `You've seen the main features. Now explore freely!`,
      arrowDirection: 'top'
    }
  })

  return steps
}

export function DemoPreview({ data, onAction }: Props) {
  const [isLoading, setIsLoading] = useState(true)
  const [mode, setMode] = useState<'choose' | 'free' | 'guided'>('choose')
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [narration, setNarration] = useState('')
  const [isNarrating, setIsNarrating] = useState(false)
  const [guideSteps, setGuideSteps] = useState<DemoGuideStep[]>([])
  const [autoAdvance, setAutoAdvance] = useState(false)

  // Get current overlay step
  const currentOverlay: OverlayStep | null = guideSteps[currentStep]?.overlay || null

  // Fetch template info and set up guide steps
  useEffect(() => {
    async function setupGuide() {
      const knowledge = getDemoKnowledge(data.id)
      const localSteps = knowledge?.demoGuide?.steps

      if (localSteps && localSteps.length > 0) {
        setGuideSteps(localSteps)
        return
      }

      try {
        const response = await fetch(`${api.baseUrl}/api/templates/${data.id}`)
        if (response.ok) {
          const template = await response.json()
          setGuideSteps(generateDynamicSteps({ ...data, ...template }))
        } else {
          setGuideSteps(generateDynamicSteps(data))
        }
      } catch {
        setGuideSteps(generateDynamicSteps(data))
      }
    }

    setupGuide()
  }, [data.id, data])

  // Fetch AI narration when step changes in guided mode
  useEffect(() => {
    if (mode === 'guided' && guideSteps.length > 0) {
      fetchNarration()
    }
  }, [currentStep, mode, guideSteps])

  // Auto-advance for 'view' type steps
  useEffect(() => {
    if (mode !== 'guided' || !autoAdvance) return

    const step = guideSteps[currentStep]
    if (step?.overlay?.type === 'view') {
      const timer = setTimeout(() => {
        if (currentStep < guideSteps.length - 1) {
          setCurrentStep(prev => prev + 1)
        }
      }, 5000) // 5 seconds for view steps

      return () => clearTimeout(timer)
    }
  }, [currentStep, mode, guideSteps, autoAdvance])

  const fetchNarration = async () => {
    const step = guideSteps[currentStep]
    if (!step) return

    setIsNarrating(true)
    const aiNarration = await api.getNarration(data.id, currentStep, step.description)
    setNarration(aiNarration)
    setIsNarrating(false)
  }

  const startGuide = useCallback(() => {
    setMode('guided')
    setCurrentStep(0)
    setAutoAdvance(true)
  }, [])

  const nextStep = useCallback(() => {
    if (currentStep < guideSteps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }, [currentStep, guideSteps.length])

  const prevStep = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }, [currentStep])

  // Handle step completion from overlay
  const handleStepComplete = useCallback(() => {
    nextStep()
  }, [nextStep])

  // Fullscreen container classes
  const containerClasses = isFullscreen
    ? "fixed inset-0 z-50 bg-white flex flex-col"
    : "rounded-2xl bg-white/95 backdrop-blur-sm border border-gray-200 shadow-xl overflow-hidden"

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={containerClasses}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-gray-800 border-b border-gray-700 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500 cursor-pointer" onClick={() => !isFullscreen && onAction('back_to_start')} />
            <span className="w-3 h-3 rounded-full bg-yellow-500" />
            <span className="w-3 h-3 rounded-full bg-green-500 cursor-pointer" onClick={() => setIsFullscreen(!isFullscreen)} />
          </div>
          <span className="text-sm font-medium text-white">{data.name}</span>
        </div>
        <div className="flex items-center gap-3">
          {mode === 'guided' && (
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-xs text-green-400">AI Guiding</span>
            </div>
          )}
          {/* Fullscreen toggle */}
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-1.5 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
            title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
          >
            {isFullscreen ? (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              </svg>
            )}
          </button>
          <a
            href={data.url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-lg bg-white/10 text-white text-xs font-medium
                       hover:bg-white/20 transition-colors flex items-center gap-1"
          >
            ↗ New tab
          </a>
        </div>
      </div>

      {/* Mode Selection Overlay or Iframe - MUCH LARGER */}
      <div className={`relative bg-gray-100 flex-1 ${isFullscreen ? 'h-full' : 'h-[70vh] min-h-[500px]'}`}>
        <AnimatePresence mode="wait">
          {mode === 'choose' ? (
            <motion.div
              key="choose"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-gradient-to-br from-emerald-50 to-green-50 flex items-center justify-center p-8"
            >
              <div className="text-center max-w-lg">
                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center">
                  <span className="text-4xl">🚀</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {data.name}
                </h3>
                <p className="text-gray-600 mb-8">
                  {data.description}
                </p>

                {/* Features list */}
                {data.features && data.features.length > 0 && (
                  <div className="flex flex-wrap justify-center gap-2 mb-8">
                    {data.features.map((feature, i) => (
                      <span key={i} className="px-3 py-1 bg-white rounded-full text-sm text-gray-600 shadow-sm">
                        {feature}
                      </span>
                    ))}
                  </div>
                )}

                <p className="text-sm text-gray-500 mb-6">
                  How would you like to explore this demo?
                </p>
                <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                  <button
                    onClick={() => setMode('free')}
                    className="p-6 rounded-xl border-2 border-gray-200 bg-white hover:border-emerald-400 hover:bg-emerald-50 transition-all group"
                  >
                    <svg className="w-10 h-10 mx-auto mb-3 text-gray-400 group-hover:text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    <span className="font-semibold text-gray-900 block">Explore Freely</span>
                    <span className="text-xs text-gray-500 mt-1 block">Browse at your own pace</span>
                  </button>
                  <button
                    onClick={startGuide}
                    className="p-6 rounded-xl border-2 border-emerald-200 bg-emerald-50 hover:border-green-400 hover:bg-green-100 transition-all group relative overflow-hidden"
                  >
                    {/* Animated background */}
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 to-green-400/20 animate-pulse" />
                    <svg className="w-10 h-10 mx-auto mb-3 text-emerald-500 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                    <span className="font-semibold text-gray-900 block relative z-10">AI Guide Me</span>
                    <span className="text-xs text-emerald-600 mt-1 block relative z-10">✨ Visual tour with highlights</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="iframe"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full h-full relative"
            >
              {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-50 z-30">
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin" />
                    <span className="text-gray-500">Loading {data.name}...</span>
                  </div>
                </div>
              )}

              {/* Iframe container */}
              <div className="relative w-full h-full">
                <iframe
                  src={data.url}
                  className="w-full h-full border-0"
                  onLoad={() => setIsLoading(false)}
                  title={data.name}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                />

                {/* Visual Overlay - Shows highlights and arrows */}
                {mode === 'guided' && !isLoading && (
                  <DemoOverlay
                    step={currentOverlay}
                    isActive={mode === 'guided'}
                    onStepComplete={handleStepComplete}
                  />
                )}
              </div>

              {/* Guide Control Bar - Bottom */}
              {mode === 'guided' && guideSteps.length > 0 && (
                <motion.div
                  key={`control-${currentStep}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/95 via-black/85 to-transparent p-4 z-30"
                >
                  <div className="max-w-4xl mx-auto">
                    {/* Progress bar */}
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex-1 h-1.5 bg-white/20 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${((currentStep + 1) / guideSteps.length) * 100}%` }}
                          className="h-full bg-gradient-to-r from-emerald-500 to-green-500"
                        />
                      </div>
                      <span className="text-white/60 text-xs whitespace-nowrap">
                        {currentStep + 1} / {guideSteps.length}
                      </span>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center">
                          <span className="text-sm">🤖</span>
                        </div>
                        <div>
                          <span className="text-emerald-400 text-xs font-medium">AI Assistant</span>
                          {isNarrating && (
                            <span className="flex gap-1 ml-2 inline-flex">
                              <span className="w-1 h-1 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                              <span className="w-1 h-1 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                              <span className="w-1 h-1 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {/* Auto-advance toggle */}
                        <button
                          onClick={() => setAutoAdvance(!autoAdvance)}
                          className={`px-3 py-1.5 rounded-lg text-xs transition-colors ${
                            autoAdvance
                              ? 'bg-emerald-600 text-white'
                              : 'bg-white/10 text-white/70 hover:bg-white/20'
                          }`}
                          title={autoAdvance ? 'Auto-advance ON' : 'Auto-advance OFF'}
                        >
                          {autoAdvance ? '⏵ Auto' : '⏸ Manual'}
                        </button>

                        <button
                          onClick={prevStep}
                          disabled={currentStep === 0}
                          className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-30 text-white text-sm transition-colors"
                        >
                          ←
                        </button>
                        <button
                          onClick={nextStep}
                          disabled={currentStep === guideSteps.length - 1}
                          className="px-6 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-sm font-medium transition-colors"
                        >
                          {currentStep === guideSteps.length - 1 ? '✓ Done' : 'Next →'}
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer - Only show when not fullscreen */}
      {!isFullscreen && (
        <div className="px-4 py-3 bg-gray-50 border-t border-gray-200 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {mode !== 'choose' && (
                <button
                  onClick={() => {
                    if (mode === 'free') {
                      setMode('guided')
                      setCurrentStep(0)
                    } else {
                      setMode('free')
                    }
                  }}
                  className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
                >
                  {mode === 'free' ? '🤖 Enable AI guide' : '👁 Explore freely'}
                </button>
              )}
              <button
                onClick={() => setIsFullscreen(true)}
                className="text-sm text-gray-500 hover:text-gray-700"
              >
                ⛶ Fullscreen
              </button>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => onAction('back_to_start')}
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 text-sm font-medium
                           hover:bg-gray-100 transition-colors"
              >
                ← Back
              </button>
              <button
                onClick={() => onAction('request_email_link', data)}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-green-600
                           text-white text-sm font-medium hover:opacity-90 transition-opacity"
              >
                📧 Send to email
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  )
}
