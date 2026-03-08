'use client';

import { useState } from 'react';
import Header from '@/components/common/Header';
import BottomNav from '@/components/common/BottomNav';
import PostCard from '@/components/feed/PostCard';
import BreakReminderCard from '@/components/feed/BreakReminderCard';
import { samplePosts } from '@/data/sampleData';

export default function Home() {
  const [feedMode, setFeedMode] = useState<'all' | 'friends' | 'communities' | 'learning' | 'suggested'>('all');

  const filteredPosts =
    feedMode === 'all' ? samplePosts : samplePosts.filter((post) => post.category === feedMode);

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />

      <main className="max-w-2xl mx-auto px-4 py-6 pb-24">
        {/* Feed Mode Selector */}
        <div className="sticky top-14 bg-white z-20 -mx-4 px-4 py-3 border-b border-gray-200 overflow-x-auto">
          <div className="flex gap-2">
            {[
              { id: 'all', label: 'All Posts' },
              { id: 'friends', label: 'Friends' },
              { id: 'communities', label: 'Communities' },
              { id: 'learning', label: 'Learning' },
              { id: 'suggested', label: 'Suggested' },
            ].map((mode) => (
              <button
                key={mode.id}
                onClick={() => setFeedMode(mode.id as typeof feedMode)}
                className={`px-4 py-2 rounded-full font-medium text-sm whitespace-nowrap transition ${
                  feedMode === mode.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        {/* Posts Feed */}
        <div className="mt-6 space-y-4">
          {filteredPosts.map((post, index) => (
            <div key={post.id}>
              {index === 3 && <BreakReminderCard />}
              <PostCard post={post} />
            </div>
          ))}
        </div>

        {/* End of Feed */}
        <div className="text-center py-12">
          <p className="text-gray-500 text-sm">That&apos;s all for now! Check back later.</p>
          <p className="text-gray-400 text-xs mt-2">✨ Take a break and do something offline!</p>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
