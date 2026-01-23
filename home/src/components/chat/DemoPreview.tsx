'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { DemoTour } from './DemoTour'
import { demoKnowledge } from '@/lib/demo-knowledge'
import { api } from '@/lib/api'

type TemplateData = {
  id: string
  name: string
  url: string
  description: string
}

type Props = {
  data: TemplateData
  onAction: (action: string, data?: any) => void
}

export function DemoPreview({ data, onAction }: Props) {
  const [isLoading, setIsLoading] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showTour, setShowTour] = useState(false)
  const [showEmailForm, setShowEmailForm] = useState(false)
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [emailSent, setEmailSent] = useState(false)
  const [emailError, setEmailError] = useState('')
  const containerRef = useRef<HTMLDivElement>(null)

  // Check if this is a ChatGPT URL (cannot be embedded in iframe)
  const isChatGPT = data.url.includes('chatgpt.com')

  // Check if this demo has a tour available
  const hasTour = Boolean(demoKnowledge[data.id]?.demoGuide?.steps?.length)

  // Handle ESC key to exit fullscreen
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isFullscreen])

  // Lock body scroll when fullscreen
  useEffect(() => {
    if (isFullscreen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isFullscreen])

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen)
  }

  const startTour = () => {
    setShowTour(true)
  }

  const handleSendEmail = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email || !email.includes('@')) {
      setEmailError('Please enter a valid email')
      return
    }

    setIsSubmitting(true)
    setEmailError('')

    try {
      const result = await api.saveLead(email, data.id, data.name, data.url, data.description)

      if (result.success) {
        setEmailSent(true)
        setShowEmailForm(false)
        // Reset after 3 seconds
        setTimeout(() => setEmailSent(false), 3000)
      } else {
        setEmailError('Failed to send. Please try again.')
      }
    } catch {
      setEmailError('Failed to send. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      {/* Normal View in Chat */}
      <motion.div
        ref={containerRef}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`rounded-xl sm:rounded-2xl bg-white/95 backdrop-blur-sm border border-gray-200 shadow-xl overflow-hidden ${
          isFullscreen ? 'hidden' : ''
        }`}
      >
        {/* Header with gradient - Mobile optimized */}
        <div className="flex items-center justify-between px-2 sm:px-4 py-2 sm:py-3 bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex gap-1 sm:gap-1.5">
              <span className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-red-500 hover:bg-red-400 transition-colors cursor-pointer" />
              <span className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-yellow-500 hover:bg-yellow-400 transition-colors cursor-pointer" />
              <span className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-500 hover:bg-green-400 transition-colors cursor-pointer" />
            </div>
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-md bg-slate-700/50">
              <span className="text-xs text-slate-400">🔒</span>
              <span className="text-xs font-medium text-slate-300 truncate max-w-[120px] md:max-w-[200px]">{data.url}</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Tour Button - Only for non-ChatGPT demos */}
            {hasTour && !isChatGPT && (
              <button
                onClick={startTour}
                className="p-1.5 sm:p-2 rounded-lg bg-purple-600/80 text-white hover:bg-purple-500
                           transition-all duration-200 group flex items-center gap-1.5"
                title="Start guided tour"
              >
                <svg
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:scale-110 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                <span className="text-xs font-medium hidden sm:inline">Tour</span>
              </button>
            )}
            {/* Fullscreen Button - Only for non-ChatGPT demos */}
            {!isChatGPT && (
            <button
              onClick={toggleFullscreen}
              className="p-1.5 sm:p-2 rounded-lg bg-slate-700/50 text-slate-300 hover:bg-slate-600 hover:text-white
                         transition-all duration-200 group"
              title="Expand to fullscreen"
            >
              <svg
                className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:scale-110 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                />
              </svg>
            </button>
            )}
            <a
              href={data.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-blue-600 text-white text-[10px] sm:text-xs font-medium
                         hover:bg-blue-500 transition-colors flex items-center gap-1 shadow-lg shadow-blue-600/25"
            >
              <span>Open</span>
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>

        {/* Iframe Container - Responsive height */}
        <div className="relative h-[250px] sm:h-[320px] md:h-[400px] bg-gradient-to-br from-gray-50 to-gray-100">
          {isChatGPT ? (
            /* ChatGPT Redirect Screen */
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
              <div className="flex flex-col items-center gap-4 sm:gap-6 p-6 sm:p-8 max-w-md text-center">
                {/* ChatGPT Logo */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                  <svg className="w-10 h-10 sm:w-12 sm:h-12 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.8956zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"/>
                  </svg>
                </div>

                {/* Title */}
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{data.name}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    This is a ChatGPT-powered assistant. You will be redirected to ChatGPT to interact with this AI.
                  </p>
                </div>

                {/* CTA Button */}
                <a
                  href={data.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600
                             text-white text-sm sm:text-base font-semibold hover:shadow-xl hover:shadow-emerald-500/30
                             transition-all duration-300 flex items-center gap-2 sm:gap-3 hover:scale-105"
                >
                  <span>Open in ChatGPT</span>
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>

                {/* Info note */}
                <p className="text-[10px] sm:text-xs text-gray-400">
                  Opens in a new tab. ChatGPT account may be required.
                </p>
              </div>
            </div>
          ) : (
            /* Regular iframe for non-ChatGPT URLs */
            <>
              {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
                  <div className="flex flex-col items-center gap-3 sm:gap-4">
                    <div className="relative w-10 h-10 sm:w-14 sm:h-14">
                      <div className="absolute inset-0 border-4 border-blue-200 rounded-full" />
                      <div className="absolute inset-0 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
                    </div>
                    <div className="text-center">
                      <p className="text-xs sm:text-sm font-medium text-gray-700">Loading demo...</p>
                      <p className="text-[10px] sm:text-xs text-gray-500 mt-1 truncate max-w-[200px]">{data.name}</p>
                    </div>
                  </div>
                </div>
              )}
              <iframe
                src={data.url}
                className="w-full h-full border-0"
                onLoad={() => setIsLoading(false)}
                title={data.name}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              />

              {/* Demo Tour Overlay */}
              <DemoTour
                demoId={data.id}
                isActive={showTour}
                onClose={() => setShowTour(false)}
              />

              {/* Floating buttons inside iframe area - Hidden on mobile */}
              <div className="absolute bottom-2 sm:bottom-4 right-2 sm:right-4 flex items-center gap-1.5 sm:gap-2">
                {hasTour && !showTour && (
                  <button
                    onClick={startTour}
                    className="hidden sm:flex px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl bg-purple-600/90 backdrop-blur-sm
                               text-white text-xs sm:text-sm font-medium hover:bg-purple-500 transition-all duration-200
                               items-center gap-2 shadow-lg hover:scale-105"
                  >
                    <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                    <span className="hidden md:inline">Start Tour</span>
                  </button>
                )}
                <button
                  onClick={toggleFullscreen}
                  className="px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl bg-black/80 backdrop-blur-sm
                             text-white text-xs sm:text-sm font-medium hover:bg-black transition-all duration-200
                             flex items-center gap-1.5 sm:gap-2 shadow-lg hover:scale-105"
                >
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                  </svg>
                  <span className="hidden sm:inline">Fullscreen</span>
                </button>
              </div>
            </>
          )}
        </div>

        {/* Footer - Mobile optimized */}
        <div className="px-3 sm:px-4 py-3 sm:py-4 bg-gradient-to-r from-gray-50 to-white border-t border-gray-100">
          <p className="text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3 line-clamp-2">{data.description}</p>

          {/* Email Form */}
          <AnimatePresence mode="wait">
            {showEmailForm ? (
              <motion.form
                key="email-form"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleSendEmail}
                className="space-y-2 sm:space-y-3"
              >
                <div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl border border-gray-300 bg-white
                               focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20
                               text-sm sm:text-base text-gray-900 placeholder-gray-400 outline-none transition-all"
                    autoFocus
                  />
                  {emailError && (
                    <p className="text-red-500 text-[10px] sm:text-xs mt-1">{emailError}</p>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowEmailForm(false)}
                    className="flex-1 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg sm:rounded-xl border border-gray-200 text-gray-700 text-xs sm:text-sm font-medium
                               hover:bg-gray-50 transition-all duration-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg sm:rounded-xl bg-gradient-to-r from-blue-600 to-purple-600
                               text-white text-xs sm:text-sm font-medium hover:shadow-lg hover:shadow-purple-500/25
                               transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed
                               flex items-center justify-center gap-1.5 sm:gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span className="hidden sm:inline">Sending...</span>
                      </>
                    ) : (
                      <>
                        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                        Send
                      </>
                    )}
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="buttons"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex gap-2"
              >
                <button
                  onClick={() => onAction('back_to_start')}
                  className="flex-1 px-2 sm:px-4 py-2 sm:py-2.5 rounded-lg sm:rounded-xl border border-gray-200 text-gray-700 text-[10px] sm:text-sm font-medium
                             hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 flex items-center justify-center gap-1 sm:gap-2"
                >
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  <span className="hidden xs:inline">More</span> templates
                </button>
                {emailSent ? (
                  <div className="flex-1 px-2 sm:px-4 py-2 sm:py-2.5 rounded-lg sm:rounded-xl bg-green-500 text-white text-[10px] sm:text-sm font-medium
                                  flex items-center justify-center gap-1 sm:gap-2">
                    <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Sent!
                  </div>
                ) : (
                  <button
                    onClick={() => setShowEmailForm(true)}
                    className="flex-1 px-2 sm:px-4 py-2 sm:py-2.5 rounded-lg sm:rounded-xl bg-gradient-to-r from-blue-600 to-purple-600
                               text-white text-[10px] sm:text-sm font-medium hover:shadow-lg hover:shadow-purple-500/25
                               transition-all duration-200 flex items-center justify-center gap-1 sm:gap-2"
                  >
                    <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span className="hidden xs:inline">Send to</span> email
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Fullscreen Modal - Mobile optimized */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-sm"
          >
            {/* Fullscreen Header - Mobile optimized */}
            <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-3 sm:px-6 py-2 sm:py-4 bg-gradient-to-b from-black/80 to-transparent z-10">
              <div className="flex items-center gap-2 sm:gap-4">
                <div className="hidden sm:flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl bg-white/10 backdrop-blur-sm">
                  <span className="text-xs sm:text-sm text-white/80">🔒</span>
                  <span className="text-xs sm:text-sm font-medium text-white truncate max-w-[150px] sm:max-w-[300px] md:max-w-[400px]">{data.url}</span>
                </div>
                <span className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-green-500/20 text-green-400 text-[10px] sm:text-xs font-medium">
                  Live Demo
                </span>
              </div>
              <div className="flex items-center gap-2 sm:gap-3">
                {hasTour && (
                  <button
                    onClick={startTour}
                    className="hidden sm:flex px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl bg-purple-600 text-white text-xs sm:text-sm font-medium
                               hover:bg-purple-500 transition-colors items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                    <span className="hidden md:inline">Guided Tour</span>
                  </button>
                )}
                <a
                  href={data.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl bg-blue-600 text-white text-xs sm:text-sm font-medium
                             hover:bg-blue-500 transition-colors flex items-center gap-1.5 sm:gap-2"
                >
                  <span className="hidden sm:inline">Open in new tab</span>
                  <span className="sm:hidden">Open</span>
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
                <button
                  onClick={toggleFullscreen}
                  className="p-2 sm:p-3 rounded-lg sm:rounded-xl bg-white/10 text-white hover:bg-white/20 transition-all duration-200"
                  title="Exit fullscreen (ESC)"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Fullscreen Iframe - Mobile optimized */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-2 sm:inset-4 top-14 sm:top-20 rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl bg-white"
            >
              <iframe
                src={data.url}
                className="w-full h-full border-0"
                title={data.name}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              />

              {/* Demo Tour Overlay in Fullscreen */}
              <DemoTour
                demoId={data.id}
                isActive={showTour}
                onClose={() => setShowTour(false)}
              />
            </motion.div>

            {/* ESC hint - Hidden on mobile */}
            <div className="hidden sm:block absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/10 backdrop-blur-sm">
              <p className="text-xs sm:text-sm text-white/60">
                Press <kbd className="px-1.5 sm:px-2 py-0.5 mx-1 rounded bg-white/20 text-white font-mono text-[10px] sm:text-xs">ESC</kbd> to exit
              </p>
            </div>

            {/* Mobile close hint */}
            <div className="sm:hidden absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm">
              <p className="text-[10px] text-white/60">Tap X to close</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
