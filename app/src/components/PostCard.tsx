import { Heart, MessageCircle, Lock, BookOpen, ChefHat, GraduationCap, Coffee, Newspaper } from 'lucide-react'
import type { Post } from '@/lib/data'

const typeConfig = {
  review: { icon: BookOpen, label: 'Review' },
  recipe: { icon: ChefHat, label: 'Recipe' },
  tutorial: { icon: GraduationCap, label: 'Tutorial' },
  ceremony: { icon: Coffee, label: 'Ceremony' },
  news: { icon: Newspaper, label: 'News' },
}

export default function PostCard({ post }: { post: Post }) {
  const config = typeConfig[post.type]
  const Icon = config.icon

  return (
    <div
      style={{ backgroundColor: '#FFFDF9', border: '1px solid #E8DCC8' }}
      className="rounded-2xl overflow-hidden hover:shadow-md transition-shadow"
    >
      <div
        style={{ backgroundColor: post.imageColor, minHeight: '120px' }}
        className="relative flex items-end p-4"
      >
        <div className="gradient-card absolute inset-0" />
        <div className="relative z-10 flex items-center gap-2">
          <div
            style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}
            className="px-2 py-0.5 rounded-full flex items-center gap-1"
          >
            <Icon size={11} color="white" />
            <span className="text-white text-xs font-sans font-medium">
              {config.label}
            </span>
          </div>
          <span
            style={{ backgroundColor: 'rgba(212,168,83,0.9)', color: '#2D1A0E' }}
            className="text-xs font-semibold font-sans px-2 py-0.5 rounded-full"
          >
            {post.teaType}
          </span>
        </div>
        {post.isLocked && (
          <div className="absolute top-3 right-3 z-10">
            <div
              style={{ backgroundColor: 'rgba(45,26,14,0.8)' }}
              className="w-8 h-8 rounded-full flex items-center justify-center"
            >
              <Lock size={14} color="#D4A853" />
            </div>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3
          style={{ color: '#2D1A0E' }}
          className="font-bold text-base leading-snug"
        >
          {post.isLocked ? (
            <span className="flex items-start gap-1">
              {post.title}
            </span>
          ) : (
            post.title
          )}
        </h3>
        <p
          style={{ color: post.isLocked ? '#B8A898' : '#4A2E1A' }}
          className="text-sm mt-2 leading-relaxed line-clamp-2"
        >
          {post.isLocked
            ? 'Subscribe to unlock this exclusive content...'
            : post.excerpt}
        </p>

        <div
          style={{ borderTop: '1px solid #E8DCC8' }}
          className="mt-3 pt-3 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <Heart size={13} color="#8B5E3C" />
              <span style={{ color: '#8B5E3C' }} className="text-xs font-sans">
                {post.likes.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <MessageCircle size={13} color="#8B5E3C" />
              <span style={{ color: '#8B5E3C' }} className="text-xs font-sans">
                {post.comments}
              </span>
            </div>
          </div>
          <span style={{ color: '#B8A898' }} className="text-xs font-sans">
            {post.date}
          </span>
        </div>

        {post.isLocked && (
          <button
            style={{ backgroundColor: '#D4A853', color: '#2D1A0E' }}
            className="mt-3 w-full py-2 rounded-full text-sm font-bold font-sans hover:opacity-90 transition-opacity flex items-center justify-center gap-1"
          >
            <Lock size={12} />
            Unlock Post
          </button>
        )}
      </div>
    </div>
  )
}
