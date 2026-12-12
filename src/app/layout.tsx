import React from 'react'
import { type Metadata } from 'next'
import { Geist_Mono, Instrument_Sans, Funnel_Display } from 'next/font/google'
import { RESUME_DATA } from '@/data/resume-data'
import { cn } from '@/lib/utils'
import { ThemeProvider } from 'next-themes'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import './globals.css'

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-instrument-sans'
})

const funnelDisplay = Funnel_Display({
  subsets: ['latin'],
  variable: '--font-funnel-display',
  display: 'swap'
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap'
})

const SITE_URL = 'https://cv.harshhaareddy.com'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${RESUME_DATA.name} — AI Engineer · AI DevOps · MLOps | CV`,
  description: `${RESUME_DATA.about}`,
  alternates: {
    canonical: SITE_URL
  },
  keywords: [
    'AI Engineer',
    'Generative AI Engineer',
    'GenAI',
    'AI Agents',
    'Multi-Agent Systems',
    'Model Context Protocol',
    'MCP',
    'RAG',
    'LLMOps',
    'AI DevOps Engineer',
    'AIOps',
    'MLOps Engineer',
    'Machine Learning Engineer',
    'MLflow',
    'Kubernetes',
    'AWS',
    'Terraform'
  ],
  authors: [{ name: RESUME_DATA.name }],
  creator: RESUME_DATA.name,
  openGraph: {
    title: `CV | ${RESUME_DATA.name}`,
    description: RESUME_DATA.about,
    url: SITE_URL,
    siteName: `CV | ${RESUME_DATA.name}`,
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: `CV | ${RESUME_DATA.name}`
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: `CV | ${RESUME_DATA.name}`,
    description: RESUME_DATA.about,
    images: ['/opengraph-image.png']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  }
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        'font-sans',
        instrumentSans.variable,
        funnelDisplay.variable,
        geistMono.variable
      )}
    >
      <body className="min-h-screen">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
