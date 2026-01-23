'use client'

import { motion } from 'framer-motion'

type TemplateData = {
  id: string
  name: string
  url: string
  description: string
  industries: string[]
}

type Props = {
  data: TemplateData[]
  onAction: (action: string, data?: any) => void
}

export function WidgetGrid({ data, onAction }: Props) {
  if (!data || data.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <span className="text-4xl mb-2 block">🔍</span>
        <p>No templates found in this category.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
      {data.map((template, index) => (
        <motion.div
          key={template.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="group rounded-lg sm:rounded-xl bg-white/90 backdrop-blur-sm border border-gray-200
                     shadow-sm overflow-hidden hover:shadow-lg active:scale-[0.98] transition-all duration-300"
        >
          {/* Preview Image Placeholder */}
          <div className="aspect-video bg-gradient-to-br from-emerald-100 to-green-100
                          flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            <span className="text-3xl sm:text-4xl opacity-50">{getTemplateIcon(template.id)}</span>
          </div>

          {/* Content */}
          <div className="p-3 sm:p-4">
            <h3 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">{template.name}</h3>
            <p className="text-[10px] sm:text-xs text-gray-500 line-clamp-2 mb-2 sm:mb-3">{template.description}</p>

            <div className="flex gap-2">
              <button
                onClick={() => onAction('view_demo', template)}
                className="flex-1 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg bg-emerald-600 text-white text-xs sm:text-sm font-medium
                           hover:bg-emerald-700 active:scale-95 transition-all"
              >
                View Demo
              </button>
              <a
                href={template.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg border border-gray-300 text-gray-700 text-xs sm:text-sm font-medium
                           hover:bg-gray-50 active:scale-95 transition-all flex items-center justify-center"
              >
                ↗
              </a>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

function getTemplateIcon(id: string): string {
  const icons: Record<string, string> = {
    'real-estate': '🏠',
    'b2b-lead-hunter': '🎯',
    'ai-whatsapp-assistant': '🤖',
    'email-campaigns': '📧',
    'business-analytics': '📊',
    'crm-sales': '💼',
    'hr-management': '👥',
    'ecommerce-stats': '🛒',
    'job-candidates': '💼',
    'finance-tracker': '💰',
    'project-kanban': '📋',
    'appointments': '📅',
    'legal-documents': '⚖️',
    'delivery-logistics': '🚚',
    'resource-library': '📚',
    'product-roadmap': '🚀',
    'workflow-automation': '⚡',
  }
  return icons[id] || '📁'
}
