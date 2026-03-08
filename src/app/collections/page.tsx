'use client';

import Header from '@/components/common/Header';
import BottomNav from '@/components/common/BottomNav';
import PostCard from '@/components/feed/PostCard';
import { samplePosts } from '@/data/sampleData';
import { FiPlus, FiFolder } from 'react-icons/fi';
import { useState } from 'react';

interface Collection {
  id: string;
  name: string;
  emoji: string;
  color: string;
  itemCount: number;
}

const defaultCollections: Collection[] = [
  { id: 'learn-later', name: 'Learn Later', emoji: '📚', color: 'from-blue-500 to-blue-600', itemCount: 5 },
  { id: 'inspiration', name: 'Inspiration', emoji: '✨', color: 'from-purple-500 to-purple-600', itemCount: 12 },
  { id: 'recipes', name: 'Recipes', emoji: '📖', color: 'from-orange-500 to-orange-600', itemCount: 8 },
  { id: 'fitness', name: 'Fitness', emoji: '💪', color: 'from-red-500 to-red-600', itemCount: 15 },
  { id: 'travel', name: 'Travel', emoji: '✈️', color: 'from-green-500 to-green-600', itemCount: 23 },
];

export default function CollectionsPage() {
  const [selectedCollection, setSelectedCollection] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const collectionItems =
    selectedCollection === 'learn-later'
      ? samplePosts.filter((p) => p.educationalValue && p.educationalValue >= 8).slice(0, 3)
      : selectedCollection === 'inspiration'
        ? samplePosts.slice(1, 4)
        : samplePosts.slice(0, 3);

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header showSearch={false} title="Collections" />

      <main className="max-w-4xl mx-auto px-4 py-6 pb-24">
        {!selectedCollection ? (
          <>
            {/* Create New Collection */}
            <button
              onClick={() => setShowCreateModal(true)}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl p-6 mb-6 flex items-center justify-center gap-3 transition"
            >
              <FiPlus size={24} />
              <span className="font-semibold">Create New Collection</span>
            </button>

            {/* Collections Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {defaultCollections.map((collection) => (
                <button
                  key={collection.id}
                  onClick={() => setSelectedCollection(collection.id)}
                  className={`bg-gradient-to-br ${collection.color} rounded-xl p-6 text-white text-left hover:shadow-lg transition group overflow-hidden relative`}
                >
                  {/* Background pattern */}
                  <div className="absolute top-0 right-0 text-6xl opacity-10 group-hover:opacity-20 transition">
                    {collection.emoji}
                  </div>

                  {/* Content */}
                  <div className="relative z-10">
                    <div className="text-4xl mb-2">{collection.emoji}</div>
                    <h3 className="text-xl font-bold mb-2">{collection.name}</h3>
                    <p className="text-sm text-white text-opacity-90">{collection.itemCount} saved items</p>
                  </div>
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* Back Button */}
            <button
              onClick={() => setSelectedCollection(null)}
              className="mb-4 text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-1"
            >
              ← Back to Collections
            </button>

            {/* Collection Header */}
            <div className={`bg-gradient-to-r ${defaultCollections.find((c) => c.id === selectedCollection)?.color} rounded-xl p-6 text-white mb-6`}>
              <div className="text-5xl mb-3">
                {defaultCollections.find((c) => c.id === selectedCollection)?.emoji}
              </div>
              <h1 className="text-2xl font-bold mb-1">
                {defaultCollections.find((c) => c.id === selectedCollection)?.name}
              </h1>
              <p className="text-white text-opacity-90">
                {collectionItems.length} items saved in this collection
              </p>
            </div>

            {/* Saved Items */}
            {collectionItems.length > 0 ? (
              <div className="space-y-4">
                {collectionItems.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <FiFolder size={48} className="mx-auto text-gray-300 mb-4" />
                <p className="text-gray-500 text-lg">No items saved yet</p>
                <p className="text-gray-400 text-sm">Save posts to this collection to organize them by purpose</p>
              </div>
            )}
          </>
        )}
      </main>

      {/* Create Collection Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6">
            <h2 className="font-bold text-lg text-gray-900 mb-4">Create New Collection</h2>

            <input
              type="text"
              placeholder="Collection name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Choose an emoji</label>
              <div className="grid grid-cols-6 gap-2">
                {['📚', '✨', '🍕', '💪', '✈️', '🎮', '📸', '💻', '🌱', '💝', '🎨', '🔥'].map((emoji) => (
                  <button
                    key={emoji}
                    className="text-2xl p-2 hover:bg-gray-100 rounded-lg transition"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setShowCreateModal(false)}
                className="flex-1 px-4 py-2 bg-gray-100 text-gray-900 font-medium rounded-lg hover:bg-gray-200 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowCreateModal(false)}
                className="flex-1 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
