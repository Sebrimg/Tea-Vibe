'use client'

import { useState } from 'react'
import {
  TrendingUp,
  Users,
  DollarSign,
  BookOpen,
  Plus,
  Eye,
  Heart,
  MessageCircle,
  Lock,
  Unlock,
  BarChart2,
  Settings,
  Bell,
} from 'lucide-react'

const mockStats = [
  { label: 'Total Subscribers', value: '1,247', change: '+12%', icon: Users, color: '#4A7856' },
  { label: 'Monthly Revenue', value: '$4,832', change: '+8%', icon: DollarSign, color: '#D4A853' },
  { label: 'Posts Published', value: '64', change: '+3 this month', icon: BookOpen, color: '#8B5E3C' },
  { label: 'Profile Views', value: '18.4k', change: '+24%', icon: Eye, color: '#6B4226' },
]

const mockPosts = [
  {
    id: 1,
    title: 'Spring Harvest Matcha Comparison 2025',
    type: 'Review',
    isLocked: false,
    likes: 342,
    comments: 58,
    views: 1240,
    date: 'May 18, 2025',
  },
  {
    id: 2,
    title: 'Exclusive: Gyokuro Blind Tasting Results',
    type: 'Review',
    isLocked: true,
    likes: 891,
    comments: 143,
    views: 3100,
    date: 'May 15, 2025',
  },
  {
    id: 3,
    title: 'Matcha Latte Art Tutorial (Full Video)',
    type: 'Tutorial',
    isLocked: true,
    likes: 512,
    comments: 87,
    views: 2040,
    date: 'May 10, 2025',
  },
  {
    id: 4,
    title: 'My Tea Storage Setup at Home',
    type: 'Lifestyle',
    isLocked: false,
    likes: 203,
    comments: 41,
    views: 890,
    date: 'May 5, 2025',
  },
]

const tabs = ['Overview', 'Posts', 'Subscribers', 'Earnings', 'Settings']

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('Overview')

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 style={{ color: '#2D1A0E' }} className="text-3xl font-bold">
            Creator Dashboard
          </h1>
          <p style={{ color: '#8B5E3C' }} className="font-sans text-sm mt-1">
            Welcome back, Mei Lin
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            style={{ border: '1px solid #E8DCC8', color: '#6B4226' }}
            className="p-2 rounded-xl hover:opacity-80 transition-opacity"
            aria-label="Notifications"
          >
            <Bell size={18} />
          </button>
          <button
            style={{ backgroundColor: '#D4A853', color: '#2D1A0E' }}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold font-sans text-sm hover:opacity-90 transition-opacity"
          >
            <Plus size={16} />
            New Post
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-8 overflow-x-auto scrollbar-hide pb-1">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              backgroundColor: activeTab === tab ? '#2D1A0E' : 'transparent',
              color: activeTab === tab ? '#D4A853' : '#6B4226',
            }}
            className="px-5 py-2 rounded-full text-sm font-semibold font-sans whitespace-nowrap transition-all hover:opacity-80"
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'Overview' && (
        <div>
          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {mockStats.map((stat) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.label}
                  style={{ backgroundColor: '#FFFDF9', border: '1px solid #E8DCC8' }}
                  className="rounded-2xl p-5"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div
                      style={{ backgroundColor: `${stat.color}20`, width: 36, height: 36 }}
                      className="rounded-xl flex items-center justify-center"
                    >
                      <Icon size={18} color={stat.color} />
                    </div>
                    <span
                      style={{ color: '#4A7856', backgroundColor: '#EDF5F0' }}
                      className="text-xs font-semibold font-sans px-2 py-0.5 rounded-full"
                    >
                      {stat.change}
                    </span>
                  </div>
                  <p style={{ color: '#2D1A0E' }} className="text-2xl font-bold">
                    {stat.value}
                  </p>
                  <p style={{ color: '#8B5E3C' }} className="text-xs font-sans mt-0.5">
                    {stat.label}
                  </p>
                </div>
              )
            })}
          </div>

          {/* Charts Row */}
          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            <div
              style={{ backgroundColor: '#FFFDF9', border: '1px solid #E8DCC8' }}
              className="rounded-2xl p-5 lg:col-span-2"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 style={{ color: '#2D1A0E' }} className="font-bold">
                  Revenue (Last 6 Months)
                </h3>
                <BarChart2 size={16} color="#8B5E3C" />
              </div>
              <div className="flex items-end gap-2 h-32">
                {[2800, 3200, 3600, 4100, 4500, 4832].map((val, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      style={{
                        backgroundColor: i === 5 ? '#D4A853' : '#E8DCC8',
                        height: `${(val / 5000) * 100}%`,
                        borderRadius: '4px 4px 0 0',
                      }}
                      className="w-full"
                    />
                    <span style={{ color: '#B8A898' }} className="text-xs font-sans">
                      {['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'][i]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{ backgroundColor: '#FFFDF9', border: '1px solid #E8DCC8' }}
              className="rounded-2xl p-5"
            >
              <h3 style={{ color: '#2D1A0E' }} className="font-bold mb-4">
                Subscribers by Tier
              </h3>
              <div className="space-y-3">
                {[
                  { name: 'Leaf', count: 820, pct: 66, color: '#4A7856' },
                  { name: 'Bloom', count: 317, pct: 25, color: '#8B5E3C' },
                  { name: 'Reserve', count: 110, pct: 9, color: '#D4A853' },
                ].map((tier) => (
                  <div key={tier.name}>
                    <div className="flex justify-between mb-1">
                      <span style={{ color: '#4A2E1A' }} className="text-sm font-semibold font-sans">
                        {tier.name}
                      </span>
                      <span style={{ color: '#8B5E3C' }} className="text-sm font-sans">
                        {tier.count}
                      </span>
                    </div>
                    <div style={{ backgroundColor: '#E8DCC8' }} className="h-2 rounded-full">
                      <div
                        style={{ backgroundColor: tier.color, width: `${tier.pct}%` }}
                        className="h-full rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ borderTop: '1px solid #E8DCC8' }} className="mt-4 pt-3">
                <div className="flex justify-between">
                  <span style={{ color: '#6B4226' }} className="text-sm font-semibold font-sans">
                    Total
                  </span>
                  <span style={{ color: '#2D1A0E' }} className="text-sm font-bold font-sans">
                    1,247
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Posts Preview */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 style={{ color: '#2D1A0E' }} className="font-bold text-lg">
                Recent Posts
              </h3>
              <button
                style={{ color: '#D4A853' }}
                onClick={() => setActiveTab('Posts')}
                className="text-sm font-semibold font-sans hover:opacity-80"
              >
                View all
              </button>
            </div>
            <div className="space-y-3">
              {mockPosts.slice(0, 3).map((post) => (
                <div
                  key={post.id}
                  style={{ backgroundColor: '#FFFDF9', border: '1px solid #E8DCC8' }}
                  className="rounded-xl px-5 py-4 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    {post.isLocked ? (
                      <Lock size={14} color="#D4A853" />
                    ) : (
                      <Unlock size={14} color="#4A7856" />
                    )}
                    <div className="min-w-0">
                      <p style={{ color: '#2D1A0E' }} className="text-sm font-semibold truncate">
                        {post.title}
                      </p>
                      <p style={{ color: '#B8A898' }} className="text-xs font-sans">
                        {post.date}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 flex-shrink-0">
                    <div className="flex items-center gap-1">
                      <Heart size={12} color="#8B5E3C" />
                      <span style={{ color: '#8B5E3C' }} className="text-xs font-sans">
                        {post.likes}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye size={12} color="#8B5E3C" />
                      <span style={{ color: '#8B5E3C' }} className="text-xs font-sans">
                        {post.views.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'Posts' && (
        <div>
          <div className="flex justify-between items-center mb-5">
            <h2 style={{ color: '#2D1A0E' }} className="text-xl font-bold">
              Your Posts
            </h2>
            <button
              style={{ backgroundColor: '#D4A853', color: '#2D1A0E' }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold font-sans text-sm"
            >
              <Plus size={16} />
              New Post
            </button>
          </div>
          <div className="space-y-3">
            {mockPosts.map((post) => (
              <div
                key={post.id}
                style={{ backgroundColor: '#FFFDF9', border: '1px solid #E8DCC8' }}
                className="rounded-xl p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    {post.isLocked ? (
                      <Lock size={15} color="#D4A853" className="mt-0.5 flex-shrink-0" />
                    ) : (
                      <Unlock size={15} color="#4A7856" className="mt-0.5 flex-shrink-0" />
                    )}
                    <div>
                      <p style={{ color: '#2D1A0E' }} className="font-semibold">
                        {post.title}
                      </p>
                      <div className="flex items-center gap-3 mt-1">
                        <span
                          style={{ backgroundColor: '#F5EDD8', color: '#6B4226' }}
                          className="text-xs font-sans px-2 py-0.5 rounded-full"
                        >
                          {post.type}
                        </span>
                        <span style={{ color: '#B8A898' }} className="text-xs font-sans">
                          {post.date}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 flex-shrink-0">
                    <div className="flex items-center gap-1">
                      <Heart size={12} color="#8B5E3C" />
                      <span style={{ color: '#8B5E3C' }} className="text-xs font-sans">
                        {post.likes}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle size={12} color="#8B5E3C" />
                      <span style={{ color: '#8B5E3C' }} className="text-xs font-sans">
                        {post.comments}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye size={12} color="#8B5E3C" />
                      <span style={{ color: '#8B5E3C' }} className="text-xs font-sans">
                        {post.views.toLocaleString()}
                      </span>
                    </div>
                    <button
                      style={{ color: '#D4A853', border: '1px solid #D4A853' }}
                      className="px-3 py-1 rounded-lg text-xs font-semibold font-sans hover:opacity-80"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'Subscribers' && (
        <div
          style={{ backgroundColor: '#FFFDF9', border: '1px solid #E8DCC8' }}
          className="rounded-2xl p-8 text-center"
        >
          <Users size={48} color="#D4A853" className="mx-auto mb-4" />
          <h2 style={{ color: '#2D1A0E' }} className="text-xl font-bold mb-2">
            1,247 Active Subscribers
          </h2>
          <p style={{ color: '#8B5E3C' }} className="font-sans text-sm">
            Subscriber management coming soon
          </p>
        </div>
      )}

      {activeTab === 'Earnings' && (
        <div
          style={{ backgroundColor: '#FFFDF9', border: '1px solid #E8DCC8' }}
          className="rounded-2xl p-8 text-center"
        >
          <TrendingUp size={48} color="#D4A853" className="mx-auto mb-4" />
          <h2 style={{ color: '#2D1A0E' }} className="text-xl font-bold mb-2">
            $4,832 This Month
          </h2>
          <p style={{ color: '#8B5E3C' }} className="font-sans text-sm mb-4">
            Next payout: June 1, 2025
          </p>
          <button
            style={{ backgroundColor: '#D4A853', color: '#2D1A0E' }}
            className="px-6 py-2 rounded-full font-bold font-sans text-sm"
          >
            Request Payout
          </button>
        </div>
      )}

      {activeTab === 'Settings' && (
        <div
          style={{ backgroundColor: '#FFFDF9', border: '1px solid #E8DCC8' }}
          className="rounded-2xl p-8 text-center"
        >
          <Settings size={48} color="#D4A853" className="mx-auto mb-4" />
          <h2 style={{ color: '#2D1A0E' }} className="text-xl font-bold mb-2">
            Channel Settings
          </h2>
          <p style={{ color: '#8B5E3C' }} className="font-sans text-sm">
            Settings panel coming soon
          </p>
        </div>
      )}
    </div>
  )
}
