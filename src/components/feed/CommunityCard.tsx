'use client';

import { Community } from '@/types';
import { FiCheck } from 'react-icons/fi';
import { useState } from 'react';

interface CommunityCardProps {
  community: Community;
}

export default function CommunityCard({ community }: CommunityCardProps) {
  const [isJoined, setIsJoined] = useState(community.isJoined);

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      {/* Header with gradient background */}
      <div className={`bg-gradient-to-r ${community.color} h-20 relative`}>
        <div className="absolute top-3 right-3 text-3xl">{community.icon}</div>
      </div>

      {/* Content */}
      <div className="px-4 py-3">
        <h3 className="font-bold text-lg text-gray-900">{community.name}</h3>
        <p className="text-sm text-gray-600 mt-1 line-clamp-2">{community.description}</p>

        {/* Stats */}
        <div className="flex gap-4 mt-3 py-3 border-y border-gray-200 text-center">
          <div className="flex-1">
            <div className="font-bold text-gray-900">
              {(community.memberCount / 1000).toFixed(0)}K
            </div>
            <div className="text-xs text-gray-600">Members</div>
          </div>
          <div className="flex-1">
            <div className="font-bold text-gray-900">
              {(community.postsCount / 1000).toFixed(0)}K
            </div>
            <div className="text-xs text-gray-600">Posts</div>
          </div>
        </div>

        {/* Join Button */}
        <button
          onClick={() => setIsJoined(!isJoined)}
          className={`w-full mt-3 py-2 rounded-lg font-medium text-sm transition ${
            isJoined
              ? 'bg-gray-100 text-gray-900 hover:bg-gray-200 flex items-center justify-center gap-2'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          {isJoined && <FiCheck size={16} />}
          {isJoined ? 'Joined' : 'Join Community'}
        </button>
      </div>
    </div>
  );
}
