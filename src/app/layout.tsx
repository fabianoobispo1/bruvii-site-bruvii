import type { Metadata } from 'next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Analytics } from '@vercel/analytics/react'
import NextTopLoader from 'nextjs-toploader'
import '@uploadthing/react/styles.css'
import './globals.css'
import { SessionProvider } from 'next-auth/react'

import { Toaster } from '@/components/ui/toaster'
import ThemeProvider from '@/components/layout/ThemeToggle/theme-provider'

export const metadata: Metadata = {
  title: 'Bruvii',
  description: 'Página inicial do Bruvii',
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={'font-inter overflow-hidden'}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <SessionProvider>
            <NextTopLoader showSpinner={false} />
            <Toaster />
            <main className="">
              {children}
              <Analytics />
              <SpeedInsights />
            </main>
          </SessionProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
