'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { api } from '../../lib/api'

type Props = {
  templateId: string
  templateName: string
  onSubmit: (email: string) => void
  onSkip: () => void
}

export function EmailCapture({ templateId, templateName, onSubmit, onSkip }: Props) {
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email || !email.includes('@')) {
      setError('Please enter a valid email')
      return
    }

    setIsSubmitting(true)
    setError('')

    // Call real API to save lead and send email
    const result = await api.saveLead(email, templateId, templateName)

    if (result.success) {
      console.log(`Lead saved! ID: ${result.id}, Email sent: ${result.emailSent}`)
    }

    onSubmit(email)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl bg-gradient-to-br from-emerald-50 to-green-50 border border-emerald-200 p-6"
    >
      <div className="text-center mb-4">
        <span className="text-3xl mb-2 block">📧</span>
        <h3 className="font-semibold text-gray-900 mb-1">
          Want to receive the link in your email?
        </h3>
        <p className="text-sm text-gray-600">
          We'll send you access to <strong>{templateName}</strong> so you always have it available.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white
                       focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20
                       text-gray-900 placeholder-gray-400 outline-none transition-all"
          />
          {error && (
            <p className="text-red-500 text-xs mt-1">{error}</p>
          )}
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 px-4 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600
                       text-white font-medium hover:opacity-90 transition-opacity
                       disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Sending...
              </span>
            ) : (
              '✓ Yes, send it'
            )}
          </button>
          <button
            type="button"
            onClick={onSkip}
            className="px-4 py-3 rounded-xl border border-gray-300 text-gray-700
                       font-medium hover:bg-gray-50 transition-colors"
          >
            Just view demo
          </button>
        </div>
      </form>

      <p className="text-xs text-gray-500 text-center mt-3">
        🔒 No spam. You'll only receive the demo link.
      </p>
    </motion.div>
  )
}
