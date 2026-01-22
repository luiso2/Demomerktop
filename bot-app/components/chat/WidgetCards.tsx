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

const industryIcons: Record<string, string> = {
  'real-estate': '🏠',
  'lead-generation': '🎯',
  'ai': '🤖',
  'email-marketing': '📧',
  'analytics': '📊',
  'crm': '💼',
  'hr': '👥',
  'ecommerce': '🛒',
  'recruitment': '💼',
  'finance': '💰',
  'project-management': '📋',
  'scheduling': '📅',
  'legal': '⚖️',
  'logistics': '🚚',
  'knowledge-base': '📚',
  'product-management': '🚀',
  'automation': '⚡',
}

export function WidgetCards({ data, onAction }: Props) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
      {data.map((industry, index) => (
        <motion.button
          key={industry.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          onClick={() => onAction('select_industry', { industry: industry.id, name: industry.name })}
          className="flex flex-col items-center p-4 rounded-xl bg-white/90 backdrop-blur-sm
                     border border-gray-200 shadow-sm
                     hover:bg-blue-50 hover:border-blue-300 hover:shadow-md
                     transition-all duration-200 group"
        >
          <span className="text-2xl mb-2 group-hover:scale-110 transition-transform">
            {industryIcons[industry.id] || '📁'}
          </span>
          <span className="text-sm font-medium text-gray-800 text-center">
            {industry.name}
          </span>
          <span className="text-xs text-gray-500 mt-1">
            {industry.count} template{industry.count !== 1 ? 's' : ''}
          </span>
        </motion.button>
      ))}
    </div>
  )
}
