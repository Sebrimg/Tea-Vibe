'use client'

import { useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import CreatorCard from '@/components/CreatorCard'
import { creators, categories } from '@/lib/data'

export default function ExplorePage() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [sortBy, setSortBy] = useState('popular')

  const filtered = creators
    .filter((c) => {
      const matchSearch =
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.specialty.toLowerCase().includes(search.toLowerCase()) ||
        c.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
      const matchCategory =
        activeCategory === 'All' ||
        c.specialty.toLowerCase().includes(activeCategory.toLowerCase()) ||
        c.tags.some((t) =>
          t.toLowerCase().includes(activeCategory.toLowerCase())
        )
      return matchSearch && matchCategory
    })
    .sort((a, b) => {
      if (sortBy === 'popular') return b.followers - a.followers
      if (sortBy === 'rating') return b.rating - a.rating
      if (sortBy === 'newest') return a.id > b.id ? -1 : 1
      return 0
    })

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 style={{ color: '#2D1A0E' }} className="text-4xl font-bold mb-2">
          Explore Tea Creators
        </h1>
        <p style={{ color: '#6B4226' }} className="font-sans text-base">
          Discover experts across every tea style and tradition
        </p>
      </div>

      {/* Search & Sort Row */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search
            size={16}
            color="#8B5E3C"
            className="absolute left-3 top-1/2 -translate-y-1/2"
          />
          <input
            type="text"
            placeholder="Search by name, style, or tag..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              backgroundColor: '#FFFDF9',
              border: '1px solid #E8DCC8',
              color: '#2D1A0E',
            }}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm font-sans outline-none focus:ring-2 focus:ring-amber-300"
          />
        </div>
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={15} color="#8B5E3C" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              backgroundColor: '#FFFDF9',
              border: '1px solid #E8DCC8',
              color: '#2D1A0E',
            }}
            className="pl-3 pr-8 py-2.5 rounded-xl text-sm font-sans outline-none"
          >
            <option value="popular">Most Popular</option>
            <option value="rating">Top Rated</option>
            <option value="newest">Newest</option>
          </select>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              backgroundColor: activeCategory === cat ? '#2D1A0E' : '#FFFDF9',
              color: activeCategory === cat ? '#D4A853' : '#6B4226',
              border: `1px solid ${activeCategory === cat ? '#2D1A0E' : '#E8DCC8'}`,
            }}
            className="px-4 py-1.5 rounded-full text-sm font-sans font-medium whitespace-nowrap hover:opacity-80 transition-opacity flex-shrink-0"
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="text-center py-24">
          <p style={{ color: '#8B5E3C' }} className="text-xl font-semibold">
            No creators found
          </p>
          <p style={{ color: '#B8A898' }} className="font-sans text-sm mt-2">
            Try adjusting your search or filters
          </p>
        </div>
      ) : (
        <>
          <p style={{ color: '#8B5E3C' }} className="text-sm font-sans mb-4">
            {filtered.length} creator{filtered.length !== 1 ? 's' : ''} found
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((creator) => (
              <CreatorCard key={creator.id} creator={creator} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
