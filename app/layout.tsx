import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Nitheesh Varma — Data Engineer',
  description: 'Portfolio of Nitheesh Varma: Data Engineer',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}
