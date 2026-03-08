'use client';

import Header from '@/components/common/Header';
import BottomNav from '@/components/common/BottomNav';
import CommunityCard from '@/components/feed/CommunityCard';
import { sampleCommunities } from '@/data/sampleData';
import { FiSearch } from 'react-icons/fi';
import { useState } from 'react';

export default function CommunitiesPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCommunities = sampleCommunities.filter(
    (community) =>
      community.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      community.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const joinedCommunities = filteredCommunities.filter((c) => c.isJoined);
  const recommendedCommunities = filteredCommunities.filter((c) => !c.isJoined);

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header showSearch={false} title="Communities" />

      <main className="max-w-4xl mx-auto px-4 py-6 pb-24">
        {/* Search */}
        <div className="sticky top-14 bg-white z-20 -mx-4 px-4 py-4 border-b border-gray-200 mb-6">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search communities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Joined Communities */}
        {joinedCommunities.length > 0 && (
          <section className="mb-12">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Your Communities</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {joinedCommunities.map((community) => (
                <CommunityCard key={community.id} community={community} />
              ))}
            </div>
          </section>
        )}

        {/* Recommended Communities */}
        {recommendedCommunities.length > 0 && (
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-4">Recommended Communities</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recommendedCommunities.map((community) => (
                <CommunityCard key={community.id} community={community} />
              ))}
            </div>
          </section>
        )}

        {filteredCommunities.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-sm">No communities found matching your search.</p>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
