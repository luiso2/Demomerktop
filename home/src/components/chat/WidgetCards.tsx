'use client'

import { motion } from 'framer-motion'

type IndustryData = {
  id: string
  name: string
  icon: string
  description: string
  count: number
}

type Props = {
  data: IndustryData[]
  onAction: (action: string, data?: any) => void
}

export function WidgetCards({ data, onAction }: Props) {
  const handleClick = (industry: IndustryData) => {
    if (!industry?.id) {
      console.error('WidgetCards: industry data is missing', industry)
      return
    }
    onAction('select_industry', { industry: industry.id, name: industry.name })
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
      {data.map((industry, index) => (
        <motion.button
          key={industry.id || index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          onClick={() => handleClick(industry)}
          className="flex flex-col items-center p-3 sm:p-4 rounded-lg sm:rounded-xl bg-white/90 backdrop-blur-sm
                     border border-gray-200 shadow-sm
                     hover:bg-blue-50 hover:border-blue-300 hover:shadow-md
                     active:scale-95 transition-all duration-200 group"
        >
          <span className="text-xl sm:text-2xl mb-1.5 sm:mb-2 group-hover:scale-110 transition-transform">
            {industry.icon || '📁'}
          </span>
          <span className="text-xs sm:text-sm font-medium text-gray-800 text-center leading-tight">
            {industry.name || 'Unknown'}
          </span>
          <span className="text-[10px] sm:text-xs text-gray-500 mt-0.5 sm:mt-1">
            {industry.count || 0} template{industry.count !== 1 ? 's' : ''}
          </span>
        </motion.button>
      ))}
    </div>
  )
}
