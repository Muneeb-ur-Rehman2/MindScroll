'use client';

import Header from '@/components/common/Header';
import BottomNav from '@/components/common/BottomNav';
import { FiImage, FiX } from 'react-icons/fi';
import { useState } from 'react';
import { sampleUsers } from '@/data/sampleData';
import Image from 'next/image';

export default function CreatePage() {
  const [content, setContent] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('friends');
  const [showPreview, setShowPreview] = useState(false);
  const currentUser = sampleUsers.currentUser;

  const categories = [
    { id: 'friends', label: 'Friends', color: 'bg-purple-100 text-purple-700' },
    { id: 'communities', label: 'Communities', color: 'bg-blue-100 text-blue-700' },
    { id: 'learning', label: 'Learning', color: 'bg-green-100 text-green-700' },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header showSearch={false} title="Create" />

      <main className="max-w-2xl mx-auto px-4 py-6 pb-24">
        {/* Create Post Card */}
        <div className="bg-white rounded-xl overflow-hidden">
          {/* Header */}
          <div className="px-4 py-3 border-b border-gray-200 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200 flex-shrink-0 relative">
              <Image
                src={currentUser.avatar}
                alt={currentUser.name}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <div className="font-semibold text-sm">{currentUser.name}</div>
              <div className="text-xs text-gray-500">@{currentUser.username}</div>
            </div>
          </div>

          {/* Content Area */}
          <div className="p-4 border-b border-gray-200">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What's on your mind? 💭 Share something meaningful with your community..."
              className="w-full text-lg placeholder-gray-400 focus:outline-none resize-none"
              rows={6}
            />
          </div>

          {/* Category Selection */}
          <div className="px-4 py-3 border-b border-gray-200">
            <p className="text-xs font-semibold text-gray-600 mb-2">Post Category</p>
            <div className="flex gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition ${
                    selectedCategory === cat.id
                      ? `${cat.color} ring-2 ring-offset-1 ring-blue-600`
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="px-4 py-3 bg-gray-50 flex gap-2 items-center justify-between">
            <button className="p-2 hover:bg-gray-200 rounded-lg transition text-gray-600">
              <FiImage size={20} />
            </button>
            <div className="flex gap-2">
              <button
                onClick={() => setShowPreview(true)}
                className="px-4 py-2 text-gray-700 font-medium hover:bg-gray-200 rounded-lg transition"
              >
                Preview
              </button>
              <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition disabled:opacity-50"
                disabled={content.trim().length === 0}
              >
                Post
              </button>
            </div>
          </div>
        </div>

        {/* Tips */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mt-6">
          <h3 className="font-semibold text-blue-900 mb-2">💡 Tips for Meaningful Posts</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>✓ Share your genuine thoughts and experiences</li>
            <li>✓ Be respectful and constructive in discussions</li>
            <li>✓ Choose the right category for better visibility</li>
            <li>✓ Use encouraging language that builds community</li>
          </ul>
        </div>
      </main>

      {/* Preview Modal */}
      {showPreview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[80vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h2 className="font-bold text-lg">Preview</h2>
              <button
                onClick={() => setShowPreview(false)}
                className="p-1 hover:bg-gray-100 rounded-full transition"
              >
                <FiX size={20} />
              </button>
            </div>

            <div className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200 flex-shrink-0 relative">
                  <Image
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="font-semibold text-sm">{currentUser.name}</div>
                  <div className="text-xs text-gray-500">just now</div>
                </div>
              </div>

              <span
                className={`inline-block text-xs font-medium px-2 py-1 rounded-full ${
                  selectedCategory === 'communities'
                    ? 'bg-blue-100 text-blue-700'
                    : selectedCategory === 'learning'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-purple-100 text-purple-700'
                }`}
              >
                {categories.find((c) => c.id === selectedCategory)?.label}
              </span>

              <p className="text-sm text-gray-900 mt-3 leading-relaxed">{content}</p>

              <div className="mt-4 pt-4 border-t border-gray-200 text-xs text-gray-600 flex gap-4">
                <span>👍 0</span>
                <span>💡 0</span>
                <span>✨ 0</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
