import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Teknolytx - Where Technology Meets Analytics',
  description: 'Revolutionary software solutions engineered to steer your business towards success. Accelerate your software development journey with tailor-made engineering solutions.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen`}>
        {/* Site-wide background overlay */}
        <div className="fixed inset-0 -z-10 pointer-events-none">
          <div
            className="absolute -left-40 top-24 w-[60vw] h-[60vw] rounded-full opacity-30 blur-3xl"
            style={{ background: 'radial-gradient(closest-side, rgba(37,99,235,0.28), rgba(37,99,235,0) 70%)' }}
          />
          <div
            className="absolute -right-40 -top-10 w-[60vw] h-[60vw] rounded-full opacity-30 blur-3xl"
            style={{ background: 'radial-gradient(closest-side, rgba(244,63,94,0.28), rgba(244,63,94,0) 70%)' }}
          />
        </div>

        <Header />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
