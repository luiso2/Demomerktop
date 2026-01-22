'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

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

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="rounded-2xl bg-white/95 backdrop-blur-sm border border-gray-200 shadow-xl overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-400" />
            <span className="w-3 h-3 rounded-full bg-yellow-400" />
            <span className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <span className="text-sm font-medium text-gray-700">{data.name}</span>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={data.url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-medium
                       hover:bg-blue-700 transition-colors flex items-center gap-1"
          >
            Open in new tab ↗
          </a>
        </div>
      </div>

      {/* Iframe Container - LARGER SIZE */}
      <div className="relative h-[70vh] min-h-[500px] max-h-[800px] bg-gray-100">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
            <div className="flex flex-col items-center gap-3">
              <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
              <span className="text-sm text-gray-500">Loading demo...</span>
            </div>
          </div>
        )}
        <iframe
          src={data.url}
          className="w-full h-full"
          onLoad={() => setIsLoading(false)}
          title={data.name}
        />
      </div>

      {/* Footer */}
      <div className="px-4 py-3 bg-gray-50 border-t border-gray-200">
        <p className="text-xs text-gray-500 mb-3">{data.description}</p>
        <div className="flex gap-2">
          <button
            onClick={() => onAction('back_to_start')}
            className="flex-1 px-4 py-2 rounded-lg border border-gray-300 text-gray-700 text-sm font-medium
                       hover:bg-gray-100 transition-colors"
          >
            ← Browse more templates
          </button>
          <button
            className="flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600
                       text-white text-sm font-medium hover:opacity-90 transition-opacity"
          >
            📧 Send to my email
          </button>
        </div>
      </div>
    </motion.div>
  )
}
