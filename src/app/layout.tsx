// src/app/layout.tsx
import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Sidebar } from '@/components/sidebar'
import { MobileHeader } from '@/components/mobile-header'
import { MobileBottomNav } from '@/components/mobile-bottom-nav'

export const metadata: Metadata = {
  title: 'Date Night',
  description: 'Our Criterion Collection watchlist',
}

export const viewport: Viewport = { viewportFit: 'cover', themeColor: '#141d58' }

const THEME_SCRIPT = `
try {
  var stored = localStorage.getItem('theme');
  if (stored === 'dark' || (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
  }
} catch (e) {}
`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/bagel-fat-one-400-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: static inline script, no user input */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex h-dvh flex-col">
        <MobileHeader />
        <div className="flex flex-1 overflow-hidden bg-background">
          <div className="hidden md:flex h-full">
            <Sidebar />
          </div>
          <main className="min-w-0 flex-1 overflow-y-auto">{children}</main>
        </div>
        <MobileBottomNav />
      </body>
    </html>
  )
}
