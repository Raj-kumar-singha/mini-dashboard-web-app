import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'
import { Navigation } from '@/components/Navigation'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'E-Solve Collections Dashboard',
  description: 'AI-powered collections platform dashboard',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className="overflow-x-hidden">
      <body className={`${inter.className} overflow-x-hidden w-full max-w-full`}>
        <Providers>
          <Navigation />
          <main className="min-h-screen bg-base-100 overflow-x-hidden w-full max-w-full pt-16 sm:pt-20">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  )
}

