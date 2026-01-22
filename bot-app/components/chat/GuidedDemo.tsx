'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

type Props = {
  demoId: string
  demoName: string
  demoUrl: string
  onClose: () => void
}

type DemoStep = {
  narration: string
  screenshot?: string
}

export function GuidedDemo({ demoId, demoName, demoUrl, onClose }: Props) {
  const [mode, setMode] = useState<'choose' | 'self' | 'guided'>('choose')
  const [currentStep, setCurrentStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [screenshot, setScreenshot] = useState<string | null>(null)
  const [narration, setNarration] = useState('')
  const [wsConnected, setWsConnected] = useState(false)
  const wsRef = useRef<WebSocket | null>(null)
  const sessionIdRef = useRef<string | null>(null)

  // Demo guides stored locally for now
  const localGuides: Record<string, DemoStep[]> = {
    'real-estate': [
      { narration: 'Bienvenido a Real Estate. Esta plataforma te permite gestionar propiedades de alquiler con un mapa interactivo.' },
      { narration: 'En la parte superior tienes filtros para buscar por precio, habitaciones y ubicacion.' },
      { narration: 'Cada propiedad muestra fotos, descripcion y precio. Puedes hacer clic para ver mas detalles.' },
      { narration: 'El dashboard del propietario te da estadisticas de ocupacion y pagos.' },
    ],
    'b2b-lead-hunter': [
      { narration: 'Este es B2B Lead Hunter, tu CRM para prospeccion de clientes.' },
      { narration: 'El dashboard muestra tus KPIs: leads nuevos, tasa de conversion, y revenue proyectado.' },
      { narration: 'El pipeline visual te permite arrastrar deals entre etapas.' },
      { narration: 'Cada lead tiene historial completo de interacciones y notas.' },
    ],
    'ai-whatsapp-assistant': [
      { narration: 'AI WhatsApp Assistant automatiza tu atencion al cliente via WhatsApp.' },
      { narration: 'La interfaz muestra todas las conversaciones activas.' },
      { narration: 'La IA responde automaticamente basandose en tu base de conocimiento.' },
      { narration: 'Puedes tomar control manual en cualquier momento.' },
    ],
  }

  const currentGuide = localGuides[demoId] || [
    { narration: 'Bienvenido a este demo. Explora las funcionalidades disponibles.' },
    { narration: 'Esta herramienta esta disenada para mejorar tu productividad.' },
    { narration: 'Prueba las diferentes secciones del menu.' },
  ]

  useEffect(() => {
    return () => {
      if (wsRef.current) {
        wsRef.current.close()
      }
    }
  }, [])

  const startGuidedDemo = () => {
    setMode('guided')
    setCurrentStep(0)
    setNarration(currentGuide[0].narration)
    setIsPlaying(true)
  }

  const nextStep = () => {
    if (currentStep < currentGuide.length - 1) {
      const next = currentStep + 1
      setCurrentStep(next)
      setNarration(currentGuide[next].narration)
    } else {
      setIsPlaying(false)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      const prev = currentStep - 1
      setCurrentStep(prev)
      setNarration(currentGuide[prev].narration)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-4xl mx-auto"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <span className="text-white font-bold">M</span>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{demoName}</h3>
            <p className="text-xs text-gray-500">Demo Interactivo</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors"
        >
          <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Mode Selection */}
      <AnimatePresence mode="wait">
        {mode === 'choose' && (
          <motion.div
            key="choose"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100"
          >
            <p className="text-center text-gray-700 mb-6">
              Como quieres explorar el demo?
            </p>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setMode('self')}
                className="p-4 rounded-xl border-2 border-gray-200 hover:border-blue-400 hover:bg-blue-50 transition-all group"
              >
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gray-100 group-hover:bg-blue-100 flex items-center justify-center">
                  <svg className="w-6 h-6 text-gray-600 group-hover:text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h4 className="font-medium text-gray-900">Explorar Solo</h4>
                <p className="text-xs text-gray-500 mt-1">Navega libremente por el demo</p>
              </button>

              <button
                onClick={startGuidedDemo}
                className="p-4 rounded-xl border-2 border-gray-200 hover:border-purple-400 hover:bg-purple-50 transition-all group"
              >
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gray-100 group-hover:bg-purple-100 flex items-center justify-center">
                  <svg className="w-6 h-6 text-gray-600 group-hover:text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h4 className="font-medium text-gray-900">Guia del Bot</h4>
                <p className="text-xs text-gray-500 mt-1">Te muestro paso a paso</p>
              </button>
            </div>
          </motion.div>
        )}

        {mode === 'self' && (
          <motion.div
            key="self"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            {/* Demo iframe */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200">
              <div className="absolute top-0 left-0 right-0 h-8 bg-gray-800 flex items-center px-3 gap-2 z-10">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="flex-1 mx-4">
                  <div className="bg-gray-700 rounded px-3 py-0.5 text-xs text-gray-300 truncate">
                    {demoUrl}
                  </div>
                </div>
              </div>
              <iframe
                src={demoUrl}
                className="w-full h-[500px] pt-8"
                title={demoName}
              />
            </div>

            {/* Controls */}
            <div className="flex justify-between items-center">
              <button
                onClick={() => setMode('choose')}
                className="text-sm text-gray-500 hover:text-gray-700"
              >
                Volver a opciones
              </button>
              <button
                onClick={startGuidedDemo}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors"
              >
                Activar guia del bot
              </button>
            </div>
          </motion.div>
        )}

        {mode === 'guided' && (
          <motion.div
            key="guided"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            {/* Demo with overlay */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200">
              {/* Browser header */}
              <div className="absolute top-0 left-0 right-0 h-8 bg-gray-800 flex items-center px-3 gap-2 z-20">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="flex-1 mx-4">
                  <div className="bg-gray-700 rounded px-3 py-0.5 text-xs text-gray-300 truncate">
                    {demoUrl}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  <span className="text-xs text-green-400">Bot Activo</span>
                </div>
              </div>

              {/* Iframe */}
              <iframe
                src={demoUrl}
                className="w-full h-[500px] pt-8"
                title={demoName}
              />

              {/* Narration overlay */}
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/60 to-transparent p-6"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex-shrink-0 flex items-center justify-center">
                    <span className="text-white font-bold text-sm">M</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-white text-sm leading-relaxed">{narration}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex-1 h-1 bg-white/20 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-500 transition-all duration-300"
                          style={{ width: `${((currentStep + 1) / currentGuide.length) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-white/60">
                        {currentStep + 1}/{currentGuide.length}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Controls */}
            <div className="flex justify-between items-center">
              <button
                onClick={() => setMode('self')}
                className="text-sm text-gray-500 hover:text-gray-700"
              >
                Explorar solo
              </button>
              <div className="flex items-center gap-2">
                <button
                  onClick={prevStep}
                  disabled={currentStep === 0}
                  className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={nextStep}
                  disabled={currentStep === currentGuide.length - 1}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
                >
                  {currentStep === currentGuide.length - 1 ? 'Finalizado' : 'Siguiente'}
                  {currentStep < currentGuide.length - 1 && (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
