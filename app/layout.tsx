import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-jost',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Aurelia Grand Hotel — Luxury Beyond Imagination',
  description:
    'Aurelia Grand Hotel is an ultra-luxury beachfront sanctuary of Michelin dining, infinity pools, private beaches and five-star suites. Experience luxury beyond imagination.',
  generator: 'v0.app',
  keywords: [
    'luxury hotel',
    'five star resort',
    'Aurelia Grand Hotel',
    'Michelin restaurant',
    'private beach',
    'infinity pool',
    'spa',
  ],
  openGraph: {
    title: 'Aurelia Grand Hotel — Luxury Beyond Imagination',
    description:
      'An ultra-luxury beachfront sanctuary of Michelin dining, infinity pools and five-star suites.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf7f0' },
    { media: '(prefers-color-scheme: dark)', color: '#0d1120' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var t = localStorage.getItem('aurelia-theme');
                  if (t === 'light') { document.documentElement.classList.remove('dark'); }
                  else { document.documentElement.classList.add('dark'); }
                } catch (e) {
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased bg-background">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
