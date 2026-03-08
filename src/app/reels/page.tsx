'use client';

import Header from '@/components/common/Header';
import BottomNav from '@/components/common/BottomNav';
import ReelCard from '@/components/reels/ReelCard';
import ReelSearch from '@/components/reels/ReelSearch';
import { sampleReels } from '@/data/sampleData';

export default function ReelsPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Header showSearch={false} title="Reels" />
      <ReelSearch />

      <main className="max-w-6xl mx-auto px-4 py-6 pb-24">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {sampleReels.map((reel) => (
            <ReelCard key={reel.id} reel={reel} />
          ))}
        </div>

        {/* Load More */}
        <div className="text-center py-12">
          <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition">
            Load More Reels
          </button>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
