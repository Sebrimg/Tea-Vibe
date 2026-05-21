'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, Leaf } from 'lucide-react'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav
      style={{ backgroundColor: '#2D1A0E', borderBottom: '1px solid #4A2E1A' }}
      className="sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div
              style={{ backgroundColor: '#D4A853' }}
              className="w-8 h-8 rounded-full flex items-center justify-center"
            >
              <Leaf size={16} color="#2D1A0E" />
            </div>
            <span
              style={{ color: '#FAF7F2' }}
              className="text-xl font-bold tracking-tight"
            >
              Tea<span style={{ color: '#D4A853' }}>Vibe</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/explore"
              style={{ color: '#D4C4A8' }}
              className="text-sm hover:opacity-80 transition-opacity font-sans"
            >
              Explore
            </Link>
            <Link
              href="/dashboard"
              style={{ color: '#D4C4A8' }}
              className="text-sm hover:opacity-80 transition-opacity font-sans"
            >
              Dashboard
            </Link>
            <Link
              href="/login"
              style={{ color: '#D4C4A8', border: '1px solid #6B4226' }}
              className="text-sm px-4 py-1.5 rounded-full hover:opacity-80 transition-opacity font-sans"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              style={{ backgroundColor: '#D4A853', color: '#2D1A0E' }}
              className="text-sm font-semibold px-4 py-1.5 rounded-full hover:opacity-90 transition-opacity font-sans"
            >
              Start Creating
            </Link>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X size={20} color="#FAF7F2" />
            ) : (
              <Menu size={20} color="#FAF7F2" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          style={{ backgroundColor: '#2D1A0E', borderTop: '1px solid #4A2E1A' }}
          className="md:hidden px-4 py-4 flex flex-col gap-4"
        >
          <Link
            href="/explore"
            style={{ color: '#D4C4A8' }}
            className="text-sm font-sans"
            onClick={() => setMobileOpen(false)}
          >
            Explore
          </Link>
          <Link
            href="/dashboard"
            style={{ color: '#D4C4A8' }}
            className="text-sm font-sans"
            onClick={() => setMobileOpen(false)}
          >
            Dashboard
          </Link>
          <Link
            href="/login"
            style={{ color: '#D4C4A8' }}
            className="text-sm font-sans"
            onClick={() => setMobileOpen(false)}
          >
            Log in
          </Link>
          <Link
            href="/signup"
            style={{ backgroundColor: '#D4A853', color: '#2D1A0E' }}
            className="text-sm font-semibold px-4 py-2 rounded-full text-center font-sans"
            onClick={() => setMobileOpen(false)}
          >
            Start Creating
          </Link>
        </div>
      )}
    </nav>
  )
}
