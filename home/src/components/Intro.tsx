import Link from 'next/link'
import Image from 'next/image'

import { IconLink } from '@/components/IconLink'

function RocketIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" {...props}>
      <path d="M12.5 2.5c-1.5 0-3 .5-4.5 1.5-1.5 1-2.5 2-3.5 3.5-.5.5-.5 1.5 0 2s1.5.5 2 0c1-1 2-2 3-2.5 1-.5 2-.5 3-.5s2 0 3 .5c1 .5 2 1.5 3 2.5.5.5 1.5.5 2 0s.5-1.5 0-2c-1-1.5-2-2.5-3.5-3.5-1.5-1-3-1.5-4.5-1.5zm0 5c-1 0-2 .5-2.5 1.5L6.5 15c-.5 1 0 2 1 2.5.5.5 1 .5 1.5.5h6c.5 0 1 0 1.5-.5 1-.5 1.5-1.5 1-2.5l-3.5-6c-.5-1-1.5-1.5-2.5-1.5zm0 3l2 3.5h-4l2-3.5zm-5 8v3h10v-3h-10z"/>
    </svg>
  )
}

function MailIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" {...props}>
      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
    </svg>
  )
}

export function Intro() {
  return (
    <>
      <div>
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Merktop Logo"
            width={44}
            height={44}
            className="h-9 w-9 rounded-lg sm:h-11 sm:w-11"
          />
          <span className="text-xl font-bold text-white sm:text-3xl">
            Merktop UI
          </span>
        </Link>
      </div>
      <h1 className="mt-14 font-display text-4xl/tight font-light text-white">
        Business Templates <br />
        <span className="text-emerald-300">For Every Industry</span>
      </h1>
      <p className="mt-4 text-sm/6 text-gray-300">
        Premium UI templates for Real Estate, CRM, E-commerce, HR, Legal Tech,
        Logistics, and more. Ready to deploy.
      </p>
      {/* Primary CTA - AI Commander */}
      <div className="mt-8">
        <Link
          href="https://merktop-bot-production.up.railway.app"
          target="_blank"
          className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition-all hover:from-emerald-400 hover:to-green-500 hover:shadow-xl hover:shadow-emerald-500/40"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
          Talk to AI Commander
          <span className="flex h-2 w-2">
            <span className="absolute inline-flex h-2 w-2 animate-ping rounded-full bg-yellow-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-yellow-500"></span>
          </span>
          <svg className="h-4 w-4 opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>
        <p className="mt-2 text-xs text-gray-400">24/7 AI assistant to help you find the perfect template</p>
      </div>

      {/* Secondary CTAs */}
      <div className="mt-6 flex flex-wrap justify-center gap-x-1 gap-y-3 sm:gap-x-2 lg:justify-start">
        <IconLink
          href="#templates"
          icon={RocketIcon}
          className="flex-none"
        >
          View Templates
        </IconLink>
        <IconLink
          href="mailto:contact@merktop.com"
          icon={MailIcon}
          className="flex-none"
        >
          Contact Us
        </IconLink>
      </div>
      <div className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
        <div className="rounded-full border border-emerald-500/50 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
          17 Templates
        </div>
        <div className="rounded-full border border-yellow-500/50 bg-yellow-500/10 px-3 py-1 text-xs text-yellow-300">
          Next.js + TypeScript
        </div>
        <div className="rounded-full border border-green-500/50 bg-green-500/10 px-3 py-1 text-xs text-green-300">
          Tailwind CSS
        </div>
      </div>
    </>
  )
}

export function IntroFooter() {
  return (
    <p className="flex items-baseline gap-x-2 text-[0.8125rem]/6 text-gray-500">
      <a href="https://merktopai.com" target="_blank" rel="noopener noreferrer">Powered by Merktop AI</a>
    </p>
  )
}
