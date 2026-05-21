import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  Star,
  Users,
  BookOpen,
  MapPin,
  BadgeCheck,
  Check,
  Lock,
  Calendar,
} from 'lucide-react'
import PostCard from '@/components/PostCard'
import { getCreatorByUsername, getPostsByCreator } from '@/lib/data'

type Props = {
  params: Promise<{ username: string }>
}

export default async function CreatorPage({ params }: Props) {
  const { username } = await params
  const creator = getCreatorByUsername(username)

  if (!creator) notFound()

  const creatorPosts = getPostsByCreator(username)
  const freePosts = creatorPosts.filter((p) => !p.isLocked)
  const lockedPosts = creatorPosts.filter((p) => p.isLocked)

  const tiers = [
    {
      name: 'Leaf',
      price: creator.tier1Price,
      color: '#4A7856',
      popular: false,
      benefits: [
        'Access to all free posts',
        'Monthly tea newsletter',
        'Community Discord access',
        'Early post notifications',
      ],
    },
    {
      name: 'Bloom',
      price: creator.tier2Price,
      color: '#8B5E3C',
      popular: true,
      benefits: [
        'Everything in Leaf',
        'Unlock all premium posts',
        'Exclusive monthly recipes',
        'Monthly Q&A sessions',
        'Sourcing recommendations',
      ],
    },
    {
      name: 'Reserve',
      price: creator.tier3Price,
      color: '#D4A853',
      popular: false,
      benefits: [
        'Everything in Bloom',
        '1-on-1 monthly consultation',
        'Personalized tea selections',
        'Behind-the-scenes content',
        'Early access to courses',
        'Physical samples (when available)',
      ],
    },
  ]

  return (
    <div>
      {/* Cover */}
      <div
        style={{ backgroundColor: creator.coverColor, height: '220px' }}
        className="w-full"
      />

      {/* Profile Header */}
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-16 mb-6">
          <div
            style={{
              backgroundColor: creator.avatarColor,
              border: '4px solid #FAF7F2',
              width: 96,
              height: 96,
              flexShrink: 0,
            }}
            className="rounded-full flex items-center justify-center"
          >
            <span style={{ color: '#FAF7F2' }} className="text-4xl font-bold">
              {creator.name[0]}
            </span>
          </div>

          <div className="flex-1 sm:mb-2">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 style={{ color: '#2D1A0E' }} className="text-2xl font-bold">
                {creator.name}
              </h1>
              {creator.isVerified && (
                <BadgeCheck size={22} color="#D4A853" fill="#2D1A0E" />
              )}
            </div>
            <p style={{ color: '#8B5E3C' }} className="font-sans text-sm">
              @{creator.username}
            </p>
          </div>

          <button
            style={{ backgroundColor: '#D4A853', color: '#2D1A0E' }}
            className="px-6 py-2.5 rounded-full font-bold font-sans text-sm hover:opacity-90 transition-opacity sm:mb-2"
          >
            Subscribe
          </button>
        </div>

        {/* Meta Row */}
        <div className="flex flex-wrap gap-4 mb-4">
          <div className="flex items-center gap-1.5">
            <Star size={14} color="#D4A853" fill="#D4A853" />
            <span style={{ color: '#4A2E1A' }} className="text-sm font-semibold font-sans">
              {creator.rating}
            </span>
            <span style={{ color: '#8B5E3C' }} className="text-sm font-sans">
              ({creator.reviewCount} reviews)
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users size={14} color="#8B5E3C" />
            <span style={{ color: '#4A2E1A' }} className="text-sm font-sans">
              {creator.followers.toLocaleString()} followers
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <BookOpen size={14} color="#8B5E3C" />
            <span style={{ color: '#4A2E1A' }} className="text-sm font-sans">
              {creator.postsCount} posts
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin size={14} color="#8B5E3C" />
            <span style={{ color: '#4A2E1A' }} className="text-sm font-sans">
              {creator.location}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar size={14} color="#8B5E3C" />
            <span style={{ color: '#4A2E1A' }} className="text-sm font-sans">
              Joined {creator.joinedDate}
            </span>
          </div>
        </div>

        {/* Specialty Tag */}
        <div
          style={{ backgroundColor: '#F5EDD8', display: 'inline-block' }}
          className="px-3 py-1 rounded-full mb-4"
        >
          <span style={{ color: '#6B4226' }} className="text-sm font-semibold font-sans">
            {creator.specialty}
          </span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {creator.tags.map((tag) => (
            <span
              key={tag}
              style={{ backgroundColor: '#E8DCC8', color: '#6B4226' }}
              className="text-xs font-sans px-2.5 py-1 rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Bio */}
        <p
          style={{ color: '#4A2E1A', borderLeft: '3px solid #D4A853' }}
          className="text-base leading-relaxed pl-4 mb-10 max-w-2xl"
        >
          {creator.longBio}
        </p>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Posts Feed */}
          <div className="lg:col-span-2">
            <h2 style={{ color: '#2D1A0E' }} className="text-xl font-bold mb-6">
              Latest Content
            </h2>

            {creatorPosts.length === 0 ? (
              <div
                style={{ backgroundColor: '#FFFDF9', border: '1px solid #E8DCC8' }}
                className="rounded-2xl p-10 text-center"
              >
                <p style={{ color: '#8B5E3C' }} className="font-sans">
                  No posts yet. Check back soon!
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {/* Free posts */}
                {freePosts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
                {/* Locked posts teaser */}
                {lockedPosts.length > 0 && (
                  <div
                    style={{ backgroundColor: '#FFFDF9', border: '2px dashed #D4A853' }}
                    className="rounded-2xl p-6 text-center"
                  >
                    <Lock size={32} color="#D4A853" className="mx-auto mb-3" />
                    <p style={{ color: '#2D1A0E' }} className="font-bold text-base mb-1">
                      {lockedPosts.length} exclusive post{lockedPosts.length !== 1 ? 's' : ''} locked
                    </p>
                    <p style={{ color: '#8B5E3C' }} className="text-sm font-sans mb-4">
                      Subscribe to Bloom or Reserve to unlock all content
                    </p>
                    <button
                      style={{ backgroundColor: '#D4A853', color: '#2D1A0E' }}
                      className="px-6 py-2 rounded-full font-bold font-sans text-sm hover:opacity-90 transition-opacity"
                    >
                      Subscribe from ${creator.tier1Price}/mo
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Subscription Tiers */}
          <div>
            <h2 style={{ color: '#2D1A0E' }} className="text-xl font-bold mb-6">
              Subscription Tiers
            </h2>
            <div className="space-y-4">
              {tiers.map((tier) => (
                <div
                  key={tier.name}
                  style={{
                    backgroundColor: tier.popular ? '#2D1A0E' : '#FFFDF9',
                    border: tier.popular ? 'none' : '1px solid #E8DCC8',
                  }}
                  className="rounded-2xl p-5"
                >
                  {tier.popular && (
                    <div
                      style={{ backgroundColor: 'rgba(212,168,83,0.2)', color: '#D4A853' }}
                      className="text-xs font-bold font-sans px-3 py-1 rounded-full inline-block mb-3"
                    >
                      Most Popular
                    </div>
                  )}
                  <div className="flex items-center gap-2 mb-1">
                    <div
                      style={{ backgroundColor: tier.color, width: 10, height: 10 }}
                      className="rounded-full"
                    />
                    <h3
                      style={{ color: tier.popular ? '#FAF7F2' : '#2D1A0E' }}
                      className="font-bold text-base"
                    >
                      {tier.name}
                    </h3>
                  </div>
                  <p
                    style={{ color: tier.popular ? '#D4A853' : '#2D1A0E' }}
                    className="text-2xl font-bold mb-3"
                  >
                    ${tier.price}
                    <span
                      style={{ color: tier.popular ? '#8B6E50' : '#8B5E3C' }}
                      className="text-sm font-normal font-sans"
                    >
                      /month
                    </span>
                  </p>
                  <ul className="space-y-2 mb-4">
                    {tier.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <Check
                          size={13}
                          color={tier.popular ? '#D4A853' : '#4A7856'}
                          className="mt-0.5 flex-shrink-0"
                        />
                        <span
                          style={{ color: tier.popular ? '#D4C4A8' : '#4A2E1A' }}
                          className="text-xs font-sans leading-relaxed"
                        >
                          {b}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <button
                    style={{
                      backgroundColor: tier.popular ? '#D4A853' : '#2D1A0E',
                      color: tier.popular ? '#2D1A0E' : '#FAF7F2',
                    }}
                    className="w-full py-2 rounded-full text-sm font-bold font-sans hover:opacity-90 transition-opacity"
                  >
                    Subscribe — ${tier.price}/mo
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
