import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'

export const metadata: Metadata = {
  title: 'TeaVibe — Creator Platform for Tea Lovers',
  description:
    "Discover and support tea creators. Get exclusive reviews, recipes, ceremonies, and tutorials from the world's best tea experts.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ backgroundColor: '#FAF7F2', margin: 0 }}>
        <Navbar />
        {children}
        <footer
          style={{
            backgroundColor: '#2D1A0E',
            color: '#D4C4A8',
            borderTop: '1px solid #4A2E1A',
          }}
          className="mt-20 py-12 px-4"
        >
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
              <div>
                <p className="font-bold text-white mb-3 font-sans text-sm">TeaVibe</p>
                <p className="text-xs leading-relaxed opacity-70">
                  The creator platform for tea lovers worldwide.
                </p>
              </div>
              <div>
                <p className="font-bold text-white mb-3 font-sans text-sm">Discover</p>
                <ul className="space-y-2 text-xs opacity-70">
                  <li>Explore Creators</li>
                  <li>Categories</li>
                  <li>Featured</li>
                </ul>
              </div>
              <div>
                <p className="font-bold text-white mb-3 font-sans text-sm">Create</p>
                <ul className="space-y-2 text-xs opacity-70">
                  <li>Start a Channel</li>
                  <li>Creator Tools</li>
                  <li>Pricing</li>
                </ul>
              </div>
              <div>
                <p className="font-bold text-white mb-3 font-sans text-sm">Company</p>
                <ul className="space-y-2 text-xs opacity-70">
                  <li>About</li>
                  <li>Blog</li>
                  <li>Contact</li>
                </ul>
              </div>
            </div>
            <div
              style={{ borderTop: '1px solid #4A2E1A' }}
              className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2"
            >
              <p className="text-xs opacity-60 font-sans">
                &copy; 2025 TeaVibe. All rights reserved.
              </p>
              <p className="text-xs opacity-60 font-sans">Terms · Privacy · Cookies</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
