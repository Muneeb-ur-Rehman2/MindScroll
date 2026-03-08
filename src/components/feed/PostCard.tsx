'use client';

import { Post } from '@/types';
import Image from 'next/image';
import { FiThumbsUp, FiMessageCircle, FiBookmark, FiInfo } from 'react-icons/fi';
import { useState } from 'react';
import CommentWarningPopup from './CommentWarningPopup';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const [showCommentWarning, setShowCommentWarning] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  return (
    <>
      <article className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-4">
        {/* Header */}
        <div className="px-4 py-3 flex items-center justify-between bg-gray-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200 flex-shrink-0 relative">
              <Image
                src={post.author.avatar}
                alt={post.author.name}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <div className="font-semibold text-sm">
                {post.author.name} {post.author.isVerified && '✓'}
              </div>
              <div className="text-xs text-gray-500">@{post.author.username}</div>
            </div>
          </div>
          <button className="text-gray-500 hover:text-gray-700">⋯</button>
        </div>

        {/* Category Badge */}
        <div className="px-4 pt-2">
          <span
            className={`text-xs font-medium px-2 py-1 rounded-full ${
              post.category === 'communities'
                ? 'bg-blue-100 text-blue-700'
                : post.category === 'learning'
                  ? 'bg-green-100 text-green-700'
                  : post.category === 'friends'
                    ? 'bg-purple-100 text-purple-700'
                    : 'bg-amber-100 text-amber-700'
            }`}
          >
            {post.community ? `📍 ${post.community}` : post.category.charAt(0).toUpperCase() + post.category.slice(1)}
          </span>
        </div>

        {/* Content */}
        <div className="px-4 py-3">
          <p className="text-sm text-gray-900 leading-relaxed">{post.content}</p>
        </div>

        {/* Image */}
        {post.image && (
          <div className="relative w-full h-64 bg-gray-100">
            <Image
              src={post.image}
              alt="Post content"
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        {/* Recommendation Info */}
        {post.reasonForRecommendation && (
          <div className="px-4 py-2 bg-blue-50 border-t border-gray-200 flex items-start gap-2">
            <FiInfo size={14} className="text-blue-600 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-blue-700">{post.reasonForRecommendation}</p>
          </div>
        )}

        {/* Reactions */}
        <div className="px-4 py-2 bg-gray-50 text-xs text-gray-600 border-t border-gray-200 flex gap-4">
          <span>👍 {post.reactions.helpful}</span>
          <span>💡 {post.reactions.learned}</span>
          <span>✨ {post.reactions.inspired}</span>
        </div>

        {/* Actions */}
        <div className="px-4 py-3 flex gap-2 border-t border-gray-200">
          <button className="flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition">
            <FiThumbsUp size={18} />
            <span className="hidden sm:inline">Helpful</span>
          </button>
          <button
            onClick={() => setShowCommentWarning(true)}
            className="flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition"
          >
            <FiMessageCircle size={18} />
            <span className="hidden sm:inline">Comment</span>
          </button>
          <button
            onClick={() => setIsSaved(!isSaved)}
            className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-lg transition ${
              isSaved ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <FiBookmark size={18} fill={isSaved ? 'currentColor' : 'none'} />
            <span className="hidden sm:inline">Save</span>
          </button>
        </div>
      </article>

      {showCommentWarning && <CommentWarningPopup onClose={() => setShowCommentWarning(false)} />}
    </>
  );
}
