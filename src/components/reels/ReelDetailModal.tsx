'use client';

import { Reel } from '@/types';
import Image from 'next/image';
import { FiX, FiInfo, FiThumbsUp } from 'react-icons/fi';

interface ReelDetailModalProps {
  reel: Reel;
  onClose: () => void;
}

export default function ReelDetailModal({ reel, onClose }: ReelDetailModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="font-bold text-lg">{reel.title}</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition"
          >
            <FiX size={20} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Thumbnail */}
          <div className="relative w-full h-80 bg-gray-100 rounded-lg overflow-hidden">
            <Image
              src={reel.thumbnail}
              alt={reel.title}
              fill
              className="object-cover"
            />
          </div>

          {/* Creator Info */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 flex-shrink-0 relative">
              <Image
                src={reel.author.avatar}
                alt={reel.author.name}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <div className="font-semibold">{reel.author.name}</div>
              <div className="text-sm text-gray-600">@{reel.author.username}</div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="font-semibold mb-2 text-lg">{reel.title}</h3>
            <p className="text-gray-700 text-sm">{reel.description}</p>
          </div>

          {/* Metadata */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-gray-200">
            <div className="text-center">
              <div className="font-bold text-lg">{(reel.views / 1000).toFixed(0)}K</div>
              <div className="text-xs text-gray-600">Views</div>
            </div>
            <div className="text-center">
              <div className="font-bold text-lg">{Math.floor(reel.duration / 60)}:{Math.floor(reel.duration % 60).toString().padStart(2, '0')}</div>
              <div className="text-xs text-gray-600">Duration</div>
            </div>
            <div className="text-center">
              <div className="font-bold text-lg">{reel.educationalValue || 0}</div>
              <div className="text-xs text-gray-600">Learning</div>
            </div>
            <div className="text-center">
              <div className="font-bold text-lg capitalize">{reel.mood}</div>
              <div className="text-xs text-gray-600">Mood</div>
            </div>
          </div>

          {/* Tags */}
          <div>
            <h4 className="font-semibold mb-2 text-sm">Topics & Tags</h4>
            <div className="flex flex-wrap gap-2">
              <span className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full font-medium">
                #{reel.topic}
              </span>
              {reel.hashtags.map((tag) => (
                <span key={tag} className="bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Recommendation Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex gap-3">
            <FiInfo className="text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-900">
              <p className="font-semibold mb-1">Why you&apos;re seeing this</p>
              <p>Trending in {reel.communityTag} community and matches your learning interests.</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition">
              <FiThumbsUp size={18} />
              Like
            </button>
            <button className="flex-1 py-2 bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium rounded-lg transition">
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
