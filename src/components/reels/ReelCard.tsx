'use client';

import { Reel } from '@/types';
import Image from 'next/image';
import { FiPlay, FiBookmark, FiInfo } from 'react-icons/fi';
import { useState } from 'react';
import ReelDetailModal from './ReelDetailModal';

interface ReelCardProps {
  reel: Reel;
}

export default function ReelCard({ reel }: ReelCardProps) {
  const [showDetail, setShowDetail] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const formatViews = (views: number) => {
    if (views >= 1000000) return (views / 1000000).toFixed(1) + 'M';
    if (views >= 1000) return (views / 1000).toFixed(1) + 'K';
    return views.toString();
  };

  return (
    <>
      <div
        className="relative aspect-[9/16] rounded-xl overflow-hidden bg-gray-900 group cursor-pointer"
        onClick={() => setShowDetail(true)}
      >
        {/* Thumbnail */}
        <div className="relative w-full h-full">
          <Image
            src={reel.thumbnail}
            alt={reel.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            priority
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
        </div>

        {/* Play Button */}
        <div className="absolute inset-0 flex items-center justify-center group-hover:opacity-100 opacity-0 transition-opacity">
          <div className="bg-white bg-opacity-90 p-4 rounded-full">
            <FiPlay size={32} className="text-black fill-black" />
          </div>
        </div>

        {/* Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
          {/* Topic Badge */}
          <div className="flex gap-2 mb-2 flex-wrap">
            <span className="text-xs bg-blue-600 bg-opacity-80 px-2 py-1 rounded-full">
              #{reel.topic}
            </span>
            {reel.isTrending && <span className="text-xs bg-red-600 bg-opacity-80 px-2 py-1 rounded-full">🔥 Trending</span>}
          </div>

          {/* Title */}
          <h3 className="text-sm font-semibold line-clamp-2 mb-2">{reel.title}</h3>

          {/* Author */}
          <div className="flex items-center justify-between">
            <div className="text-xs font-medium">@{reel.author.username}</div>
            <div className="text-xs opacity-90">{formatViews(reel.views)} views</div>
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsSaved(!isSaved);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full ${
            isSaved ? 'bg-blue-600' : 'bg-black bg-opacity-40'
          } hover:bg-opacity-60 transition text-white`}
        >
          <FiBookmark size={16} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>

      {showDetail && <ReelDetailModal reel={reel} onClose={() => setShowDetail(false)} />}
    </>
  );
}
