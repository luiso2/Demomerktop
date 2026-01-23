'use client'

import { motion } from 'framer-motion'

type PillData = {
  id: string
  label: string
  action: string
}

type Props = {
  data: PillData[]
  onAction: (action: string, data?: any) => void
}

export function WidgetPills({ data, onAction }: Props) {
  return (
    <div className="flex flex-wrap gap-1.5 sm:gap-2">
      {data.map((pill, index) => (
        <motion.button
          key={pill.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1 }}
          onClick={() => onAction(pill.action)}
          className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/90 backdrop-blur-sm border border-gray-200
                     text-xs sm:text-sm font-medium text-gray-700 shadow-sm
                     hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-700
                     active:scale-95 transition-all duration-200 hover:shadow-md"
        >
          {pill.label}
        </motion.button>
      ))}
    </div>
  )
}
