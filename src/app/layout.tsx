import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import '@/styles/globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { OfflineBanner } from '@/components/layout/OfflineBanner'
import { TourGuiado } from '@/components/ui/TourGuiado'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

export const metadata: Metadata = {
  title: 'Vestibulando do Amazonas',
  description: 'Plataforma gratuita para vestibulandos do Amazonas. Questões, simulados e materiais com foco em UEA, UFAM e ENEM.',
  keywords: ['vestibular', 'Amazonas', 'UEA', 'UFAM', 'ENEM', 'IFAM', 'estudo', 'questões'],
  authors: [
    { name: 'Felipe Amaral de Medeiros' },
    { name: 'João Victor Teixeira Tavares' },
    { name: 'Mággila Rayanne da Silva Holanda' },
  ],
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#2d632d',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', () => {
                  navigator.serviceWorker.register('/sw.js')
                })
              }
            `,
          }}
        />
      </head>
      <body className={`${inter.className} flex min-h-screen flex-col`}>
        <OfflineBanner />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <TourGuiado />
      </body>
    </html>
  )
}
