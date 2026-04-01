import type { Metadata } from 'next'
import { Fredoka, Nunito } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { CartProvider } from '@/components/layout/CartProvider'
import { CartDrawer } from '@/components/layout/CartDrawer'

const fredoka = Fredoka({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600', '700'],
})

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500', '600', '700', '800'],
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'),
  title: { template: '%s | byGossipToad', default: 'byGossipToad — Artisanal Cookies' },
  description:
    'Bold flavors. Louder looks. Artisanal cookies baked to order in New York City.',
  openGraph: {
    images: ['/images/logo-card.jpg'],
    siteName: 'byGossipToad',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body
        className={`${fredoka.variable} ${nunito.variable} font-body bg-brand-cream text-brand-brown antialiased`}
      >
        <CartProvider>
          <Header />
          <CartDrawer />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  )
}
