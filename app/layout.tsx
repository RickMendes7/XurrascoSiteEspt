import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Xurrasco - O Melhor Espetinho da Brasa',
  description: 'Espetinhos artesanais assados na brasa com tradição, sabor e qualidade. Peça pelo WhatsApp e receba em sua casa.',
  generator: 'v0.app',
  keywords: ['espetinho', 'churrasco', 'brasa', 'São Paulo', 'delivery'],
  openGraph: {
    title: 'Xurrasco - O Melhor Espetinho da Brasa',
    description: 'Espetinhos artesanais assados na brasa. Tradição e sabor em cada pedaço!',
    url: 'https://xurrasco.com',
    siteName: 'Xurrasco',
    type: 'website',
  },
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
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="./globals.css" />
      </head>
      <body className={`${_geist.variable} ${_geistMono.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
