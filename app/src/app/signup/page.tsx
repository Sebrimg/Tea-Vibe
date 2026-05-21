'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Leaf, Check } from 'lucide-react'

export default function SignupPage() {
  const [role, setRole] = useState<'fan' | 'creator'>('fan')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  return (
    <div
      className="min-h-[80vh] flex items-center justify-center px-4 py-12"
      style={{ backgroundColor: '#FAF7F2' }}
    >
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <Link href="/" className="flex items-center gap-2">
            <div
              style={{ backgroundColor: '#D4A853' }}
              className="w-10 h-10 rounded-full flex items-center justify-center"
            >
              <Leaf size={20} color="#2D1A0E" />
            </div>
            <span style={{ color: '#2D1A0E' }} className="text-2xl font-bold">
              Tea<span style={{ color: '#D4A853' }}>Vibe</span>
            </span>
          </Link>
        </div>

        <div
          style={{ backgroundColor: '#FFFDF9', border: '1px solid #E8DCC8' }}
          className="rounded-3xl p-8"
        >
          <h1 style={{ color: '#2D1A0E' }} className="text-2xl font-bold mb-1">
            Join TeaVibe
          </h1>
          <p style={{ color: '#8B5E3C' }} className="text-sm font-sans mb-6">
            Create your account and start exploring
          </p>

          {/* Role Toggle */}
          <div
            style={{ backgroundColor: '#F5EDD8', padding: 4 }}
            className="rounded-xl flex mb-6"
          >
            {(['fan', 'creator'] as const).map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                style={{
                  backgroundColor: role === r ? '#2D1A0E' : 'transparent',
                  color: role === r ? '#D4A853' : '#6B4226',
                }}
                className="flex-1 py-2 rounded-lg text-sm font-bold font-sans transition-all capitalize"
              >
                {r === 'fan' ? 'Tea Fan' : 'Tea Creator'}
              </button>
            ))}
          </div>

          {role === 'creator' && (
            <div
              style={{ backgroundColor: '#F5EDD8', border: '1px solid #D4A853' }}
              className="rounded-xl p-4 mb-5"
            >
              <p style={{ color: '#6B4226' }} className="text-sm font-semibold font-sans mb-2">
                As a creator you get:
              </p>
              {[
                'Your own channel page',
                '3 subscription tiers',
                '90% revenue share',
                'Analytics dashboard',
              ].map((benefit) => (
                <div key={benefit} className="flex items-center gap-2 mb-1">
                  <Check size={12} color="#4A7856" />
                  <span style={{ color: '#4A2E1A' }} className="text-xs font-sans">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          )}

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label
                style={{ color: '#4A2E1A' }}
                className="block text-sm font-semibold font-sans mb-1.5"
              >
                Full name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                style={{
                  backgroundColor: '#FAF7F2',
                  border: '1px solid #D4C4A8',
                  color: '#2D1A0E',
                }}
                className="w-full px-4 py-3 rounded-xl text-sm font-sans outline-none focus:ring-2 focus:ring-amber-300"
              />
            </div>

            <div>
              <label
                style={{ color: '#4A2E1A' }}
                className="block text-sm font-semibold font-sans mb-1.5"
              >
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                style={{
                  backgroundColor: '#FAF7F2',
                  border: '1px solid #D4C4A8',
                  color: '#2D1A0E',
                }}
                className="w-full px-4 py-3 rounded-xl text-sm font-sans outline-none focus:ring-2 focus:ring-amber-300"
              />
            </div>

            <div>
              <label
                style={{ color: '#4A2E1A' }}
                className="block text-sm font-semibold font-sans mb-1.5"
              >
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min. 8 characters"
                style={{
                  backgroundColor: '#FAF7F2',
                  border: '1px solid #D4C4A8',
                  color: '#2D1A0E',
                }}
                className="w-full px-4 py-3 rounded-xl text-sm font-sans outline-none focus:ring-2 focus:ring-amber-300"
              />
            </div>

            <button
              type="submit"
              style={{ backgroundColor: '#D4A853', color: '#2D1A0E' }}
              className="w-full py-3 rounded-xl font-bold font-sans text-sm hover:opacity-90 transition-opacity mt-2"
            >
              {role === 'creator' ? 'Create Creator Account' : 'Create Account'}
            </button>
          </form>

          <p
            style={{ color: '#8B5E3C' }}
            className="text-center text-xs font-sans mt-4"
          >
            By signing up you agree to our{' '}
            <a href="#" style={{ color: '#D4A853' }}>
              Terms
            </a>{' '}
            &amp;{' '}
            <a href="#" style={{ color: '#D4A853' }}>
              Privacy Policy
            </a>
          </p>

          <p
            style={{ color: '#8B5E3C' }}
            className="text-center text-sm font-sans mt-5"
          >
            Already have an account?{' '}
            <Link
              href="/login"
              style={{ color: '#D4A853' }}
              className="font-semibold hover:opacity-80"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
