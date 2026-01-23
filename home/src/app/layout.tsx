import { type Metadata } from 'next'
import { Inter } from 'next/font/google'
import localFont from 'next/font/local'
import clsx from 'clsx'

import { Providers } from '@/app/providers'
import Garlands from '@/components/Garlands'

import '@/styles/tailwind.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const monaSans = localFont({
  src: '../fonts/Mona-Sans.var.woff2',
  display: 'swap',
  variable: '--font-mona-sans',
  weight: '200 900',
})

const siteUrl = 'https://ui.merktop.com'

export const metadata: Metadata = {
  title: {
    template: '%s | Merktop UI',
    default: 'Merktop UI - Business Templates',
  },
  description:
    'Premium business UI templates for every industry. Real Estate, CRM, E-commerce, HR, Legal, and more.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Merktop UI',
    images: [
      {
        url: `${siteUrl}/banner.png`,
        width: 2560,
        height: 1440,
        alt: 'Merktop UI - Business Templates',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: [
      {
        url: `${siteUrl}/banner.png`,
        width: 2560,
        height: 1440,
        alt: 'Merktop UI',
      },
    ],
  },
  authors: [{ name: 'Merktop' }],
  keywords: ['ui', 'templates', 'business', 'dashboard', 'merktop', 'crm', 'ecommerce', 'real estate'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={clsx('h-full antialiased', inter.variable, monaSans.variable)}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-white dark:bg-gray-950">
        <Providers>{children}</Providers>
        <Garlands />
      </body>
    </html>
  )
}
