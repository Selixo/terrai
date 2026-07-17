import type { Metadata } from 'next'
import { Cormorant, DM_Sans } from 'next/font/google'

import { BackgroundDecorator } from '@/components/reuseable/background-decorator'
import { Nav } from '@/components/layout/nav'

import './globals.css'

const cormorant = Cormorant({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
})

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Terrai — AI które analizuje ziemię',
  description:
    'Kompleksowe raporty PDF o działkach budowlanych w Polsce. MPZP, media, geologia, strefy zalewowe — w 60 sekund.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pl"
      className={`${cormorant.variable} ${dmSans.variable} h-full scroll-smooth antialiased`}
    >
      <body className="bg-grid min-h-full bg-background font-body text-foreground">
        <Nav />
        <BackgroundDecorator />
        <main id="main-content">{children}</main>
      </body>
    </html>
  )
}
