import type { Metadata } from 'next'
import { Archivo } from 'next/font/google'
import './globals.css'

// Variable font with a width axis, self-hosted by Next.js at build time.
const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo' })

const title = 'Al-Taimee Hassan, Full Stack Engineer'
const description =
  'Full stack engineer in Metro Detroit working with React, TypeScript, Java, Spring Boot and AWS.'

/** SEO and link-preview metadata. The preview image is app/opengraph-image.tsx. */
export const metadata: Metadata = {
  metadataBase: new URL('https://taimee.dev'),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, url: '/', siteName: 'Al-Taimee Hassan', type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>{children}</body>
    </html>
  )
}
