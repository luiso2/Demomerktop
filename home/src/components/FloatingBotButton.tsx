'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

export function FloatingBotButton() {
  const [isVisible, setIsVisible] = useState(false)
  const [isPulsing, setIsPulsing] = useState(true)

  useEffect(() => {
    // Show after 1 second
    const timer = setTimeout(() => setIsVisible(true), 1000)
    // Stop pulsing after 5 seconds
    const pulseTimer = setTimeout(() => setIsPulsing(false), 5000)
    return () => {
      clearTimeout(timer)
      clearTimeout(pulseTimer)
    }
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Tooltip */}
      <div className="absolute -top-16 right-0 opacity-0 animate-fade-in pointer-events-none">
        <div className="bg-white dark:bg-gray-800 rounded-lg px-4 py-2 shadow-xl border border-gray-200 dark:border-gray-700">
          <p className="text-sm font-medium text-gray-900 dark:text-white whitespace-nowrap">
            Need help finding the right template?
          </p>
          <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white dark:bg-gray-800 border-r border-b border-gray-200 dark:border-gray-700 transform rotate-45" />
        </div>
      </div>

      {/* Main Button */}
      <Link
        href="https://merktop-bot-production.up.railway.app"
        target="_blank"
        className={`
          group relative flex items-center gap-3
          bg-gradient-to-r from-emerald-500 to-green-600
          hover:from-emerald-400 hover:to-green-500
          text-white font-semibold
          px-6 py-4 rounded-full
          shadow-lg shadow-emerald-500/30
          transform transition-all duration-300
          hover:scale-105 hover:shadow-xl hover:shadow-emerald-500/40
          ${isPulsing ? 'animate-pulse' : ''}
        `}
      >
        {/* Icon */}
        <div className="relative">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
            />
          </svg>
          {/* Online indicator */}
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
        </div>

        {/* Text */}
        <span className="hidden sm:inline">Talk to AI Commander</span>
        <span className="sm:hidden">AI Help</span>

        {/* Arrow on hover */}
        <svg
          className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </Link>
    </div>
  )
}
