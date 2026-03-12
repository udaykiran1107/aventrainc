import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import Navigation from '@/components/Navigation'
import AnimationScripts from '@/components/AnimationScripts'
import './globals.css'

export const metadata: Metadata = {
  title: 'AventraInc Consulting – Modern ERP Solutions',
  description: 'ERP consulting and product company helping enterprises modernize and optimize operations through advanced ERP systems globally.',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body>
        <Navigation />
        <AnimationScripts />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
