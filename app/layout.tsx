import type { Metadata } from 'next'
import { Archivo_Black, DM_Sans } from 'next/font/google'
import type { ReactNode } from 'react'
import Nav from '@/components/layout/Nav'
import ScrollReveal from '@/components/effects/ScrollReveal'
import { SITE } from '@/constants/site'
import './globals.css'

const displayFont = Archivo_Black({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-display',
})

const bodyFont = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Web Design & Development`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    title: `${SITE.name} — Web Design & Development`,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${displayFont.variable} ${bodyFont.variable}`}>
        <Nav />
        <ScrollReveal />
        {children}
      </body>
    </html>
  )
}
