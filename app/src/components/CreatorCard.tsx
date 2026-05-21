import Link from 'next/link'
import { Star, Users, BookOpen, BadgeCheck } from 'lucide-react'
import type { Creator } from '@/lib/data'

export default function CreatorCard({ creator }: { creator: Creator }) {
  return (
    <Link href={`/${creator.username}`} className="block group">
      <div
        style={{ backgroundColor: '#FFFDF9', border: '1px solid #E8DCC8' }}
        className="rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1"
      >
        <div
          style={{ backgroundColor: creator.coverColor, height: '80px' }}
          className="relative"
        >
          <div
            style={{
              backgroundColor: creator.avatarColor,
              border: '3px solid #FFFDF9',
              width: '64px',
              height: '64px',
            }}
            className="absolute -bottom-8 left-4 rounded-full flex items-center justify-center"
          >
            <span style={{ color: '#FFFDF9' }} className="text-2xl font-bold">
              {creator.name[0]}
            </span>
          </div>
          {creator.isVerified && (
            <div className="absolute top-2 right-2">
              <BadgeCheck size={20} color="#D4A853" fill="#2D1A0E" />
            </div>
          )}
        </div>

        <div className="pt-10 px-4 pb-4">
          <div className="flex items-start justify-between">
            <div>
              <h3
                style={{ color: '#2D1A0E' }}
                className="font-bold text-base leading-tight"
              >
                {creator.name}
              </h3>
              <p style={{ color: '#8B5E3C' }} className="text-xs font-sans mt-0.5">
                @{creator.username}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <Star size={12} color="#D4A853" fill="#D4A853" />
              <span style={{ color: '#6B4226' }} className="text-xs font-semibold font-sans">
                {creator.rating}
              </span>
            </div>
          </div>

          <p
            style={{ color: '#4A2E1A' }}
            className="text-sm mt-2 leading-relaxed line-clamp-2"
          >
            {creator.bio}
          </p>

          <div
            style={{ backgroundColor: '#F5EDD8' }}
            className="mt-3 px-3 py-1.5 rounded-full inline-block"
          >
            <span style={{ color: '#6B4226' }} className="text-xs font-semibold font-sans">
              {creator.specialty}
            </span>
          </div>

          <div
            style={{ borderTop: '1px solid #E8DCC8' }}
            className="mt-3 pt-3 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <Users size={12} color="#8B5E3C" />
                <span style={{ color: '#8B5E3C' }} className="text-xs font-sans">
                  {(creator.followers / 1000).toFixed(1)}k
                </span>
              </div>
              <div className="flex items-center gap-1">
                <BookOpen size={12} color="#8B5E3C" />
                <span style={{ color: '#8B5E3C' }} className="text-xs font-sans">
                  {creator.postsCount} posts
                </span>
              </div>
            </div>
            <div
              style={{ backgroundColor: '#2D1A0E', color: '#D4A853' }}
              className="text-xs font-bold font-sans px-3 py-1 rounded-full"
            >
              from ${creator.tier1Price}/mo
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
