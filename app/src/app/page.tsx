import Link from 'next/link'
import { Star, Leaf, Shield, Zap, TrendingUp, ChevronRight } from 'lucide-react'
import CreatorCard from '@/components/CreatorCard'
import PostCard from '@/components/PostCard'
import { creators, posts } from '@/lib/data'

export default function HomePage() {
  const featuredCreators = creators.slice(0, 3)
  const recentPosts = posts.slice(0, 3)

  return (
    <div>
      {/* Hero */}
      <section
        className="gradient-hero py-24 px-4"
        style={{ minHeight: '80vh', display: 'flex', alignItems: 'center' }}
      >
        <div className="max-w-5xl mx-auto w-full">
          <div className="text-center">
            <div
              style={{
                backgroundColor: 'rgba(212,168,83,0.15)',
                border: '1px solid rgba(212,168,83,0.3)',
                color: '#D4A853',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
              className="px-4 py-1.5 rounded-full text-sm font-semibold font-sans mb-6"
            >
              <Leaf size={14} />
              The Creator Platform for Tea Culture
            </div>

            <h1
              style={{ color: '#FAF7F2', lineHeight: 1.15 }}
              className="text-5xl md:text-7xl font-bold mb-6 tracking-tight"
            >
              Where Tea Lovers
              <br />
              <span style={{ color: '#D4A853' }}>Connect & Create</span>
            </h1>

            <p
              style={{ color: '#D4C4A8' }}
              className="text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-sans"
            >
              Support your favorite tea creators. Get exclusive reviews, recipes,
              ceremony guides, and tutorials — delivered directly from the world&apos;s
              best tea experts.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/explore"
                style={{ backgroundColor: '#D4A853', color: '#2D1A0E' }}
                className="px-8 py-3.5 rounded-full font-bold text-base font-sans hover:opacity-90 transition-opacity inline-flex items-center gap-2"
              >
                Explore Creators
                <ChevronRight size={18} />
              </Link>
              <Link
                href="/signup"
                style={{
                  border: '1px solid rgba(212,168,83,0.5)',
                  color: '#D4A853',
                }}
                className="px-8 py-3.5 rounded-full font-semibold text-base font-sans hover:opacity-80 transition-opacity"
              >
                Start Your Channel
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap justify-center gap-8">
              {[
                { value: '500+', label: 'Tea Creators' },
                { value: '50k+', label: 'Subscribers' },
                { value: '10k+', label: 'Posts Published' },
                { value: '4.9★', label: 'Average Rating' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p style={{ color: '#D4A853' }} className="text-3xl font-bold">
                    {stat.value}
                  </p>
                  <p style={{ color: '#D4C4A8' }} className="text-sm font-sans mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4" style={{ backgroundColor: '#F5EDD8' }}>
        <div className="max-w-5xl mx-auto">
          <h2
            style={{ color: '#2D1A0E' }}
            className="text-3xl md:text-4xl font-bold text-center mb-2"
          >
            How TeaVibe Works
          </h2>
          <p
            style={{ color: '#6B4226' }}
            className="text-center font-sans mb-12 text-base"
          >
            Simple for fans. Powerful for creators.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Star,
                color: '#D4A853',
                bg: '#FFF8E7',
                title: 'Discover Creators',
                desc: 'Browse tea experts by specialty — from matcha masters to pu-erh collectors. Find your perfect tea guide.',
              },
              {
                icon: Shield,
                color: '#4A7856',
                bg: '#EDF5F0',
                title: 'Subscribe & Support',
                desc: 'Choose a subscription tier that fits you. Unlock exclusive content and directly support the creators you love.',
              },
              {
                icon: Zap,
                color: '#8B5E3C',
                bg: '#FAF0E6',
                title: 'Learn & Enjoy',
                desc: 'Get daily reviews, secret recipes, live ceremonies, and early access to the finest teas — all in one place.',
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  style={{ backgroundColor: item.bg, border: '1px solid #E8DCC8' }}
                  className="rounded-2xl p-6"
                >
                  <div
                    style={{ backgroundColor: item.color, width: 48, height: 48 }}
                    className="rounded-xl flex items-center justify-center mb-4"
                  >
                    <Icon size={24} color="white" />
                  </div>
                  <h3
                    style={{ color: '#2D1A0E' }}
                    className="font-bold text-lg mb-2"
                  >
                    {item.title}
                  </h3>
                  <p style={{ color: '#4A2E1A' }} className="text-sm leading-relaxed font-sans">
                    {item.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Creators */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 style={{ color: '#2D1A0E' }} className="text-3xl md:text-4xl font-bold">
                Featured Creators
              </h2>
              <p style={{ color: '#6B4226' }} className="font-sans mt-1">
                Meet some of our most-loved tea experts
              </p>
            </div>
            <Link
              href="/explore"
              style={{ color: '#D4A853' }}
              className="text-sm font-semibold font-sans flex items-center gap-1 hover:opacity-80"
            >
              View all <ChevronRight size={14} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCreators.map((creator) => (
              <CreatorCard key={creator.id} creator={creator} />
            ))}
          </div>
        </div>
      </section>

      {/* Recent Posts */}
      <section className="py-20 px-4" style={{ backgroundColor: '#F5EDD8' }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 style={{ color: '#2D1A0E' }} className="text-3xl md:text-4xl font-bold">
                Latest from Creators
              </h2>
              <p style={{ color: '#6B4226' }} className="font-sans mt-1">
                Fresh tea content published this week
              </p>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* Creator CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div
            style={{ backgroundColor: '#2D1A0E' }}
            className="rounded-3xl p-12"
          >
            <div
              style={{ backgroundColor: 'rgba(212,168,83,0.2)', display: 'inline-flex', alignItems: 'center', gap: 6 }}
              className="px-4 py-1.5 rounded-full mb-6"
            >
              <TrendingUp size={14} color="#D4A853" />
              <span style={{ color: '#D4A853' }} className="text-sm font-semibold font-sans">
                For Creators
              </span>
            </div>
            <h2
              style={{ color: '#FAF7F2' }}
              className="text-3xl md:text-4xl font-bold mb-4"
            >
              Turn Your Tea Passion Into Income
            </h2>
            <p
              style={{ color: '#D4C4A8' }}
              className="text-base font-sans mb-8 max-w-xl mx-auto leading-relaxed"
            >
              Share your knowledge, build a community, and earn through subscriptions.
              TeaVibe creators keep 90% of their earnings.
            </p>
            <Link
              href="/signup"
              style={{ backgroundColor: '#D4A853', color: '#2D1A0E' }}
              className="inline-block px-10 py-3.5 rounded-full font-bold text-base font-sans hover:opacity-90 transition-opacity"
            >
              Start Creating for Free
            </Link>
            <p style={{ color: '#8B6E50' }} className="text-xs font-sans mt-4">
              No upfront cost · Set your own prices · Get paid monthly
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
