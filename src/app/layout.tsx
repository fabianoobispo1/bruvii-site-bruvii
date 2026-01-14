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
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Bruvii" />
        <meta
          property="og:description"
          content="Página inicial do Bruvii - Soluções digitais para seu negócio."
        />
        <meta
          property="og:image"
          content="/preview_logo_oficial_sem_fundo.png"
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://bruvii.com" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Bruvii" />
        <meta
          name="twitter:description"
          content="Página inicial do Bruvii - Soluções digitais para seu negócio."
        />
        <meta
          name="twitter:image"
          content="/preview_logo_oficial_sem_fundo.png"
        />
      </head>
      <body className={'font-inter overflow-hidden'}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          forcedTheme="dark"
        >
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
