import './global.css'
import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { profile } from './content/profile'

const socialImage = process.env.PAGES_EXPORT === '1' ? '/og.png' : '/og'

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: { default: profile.name, template: '%s | ' + profile.name },
  description: profile.description,
  authors: [{ name: profile.name, url: profile.linkedIn }],
  alternates: { canonical: '/' },
  openGraph: {
    title: profile.name,
    description: profile.description,
    url: profile.url,
    siteName: profile.name,
    locale: 'en_US',
    type: 'website',
    images: [{ url: socialImage, width: 1200, height: 630, alt: profile.name }],
  },
  twitter: { card: 'summary_large_image', title: profile.name, description: profile.description, images: [socialImage] },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = { themeColor: '#b0bd9e' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="font" type="font/woff2" href="/fonts/eb-garamond-latin-400-normal.woff2" crossOrigin="anonymous" />
        <link rel="preload" as="font" type="font/woff2" href="/fonts/eb-garamond-latin-400-italic.woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <a className="skip-link" href="#content">Skip to content</a>
        <main id="content">{children}</main>
        {process.env.PAGES_EXPORT !== '1' && <Analytics />}
        {process.env.PAGES_EXPORT !== '1' && <SpeedInsights />}
      </body>
    </html>
  )
}
