'use client';

import Header from '@/components/common/Header';
import BottomNav from '@/components/common/BottomNav';
import PostCard from '@/components/feed/PostCard';
import { sampleUsers, samplePosts } from '@/data/sampleData';
import Image from 'next/image';
import { FiEdit, FiShare, FiMoreHorizontal } from 'react-icons/fi';
import { useState } from 'react';

export default function ProfilePage() {
  const currentUser = sampleUsers.currentUser;
  const [activeTab, setActiveTab] = useState<'posts' | 'saved'>('posts');

  const userPosts = samplePosts.slice(0, 2);

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header showSearch={false} title="Profile" />

      <main className="max-w-2xl mx-auto px-4 pb-24">
        {/* Profile Header */}
        <div className="bg-white rounded-xl mt-4 overflow-hidden">
          {/* Cover Image */}
          <div className="relative w-full h-32 bg-gradient-to-r from-blue-500 to-purple-500" />

          {/* Profile Info */}
          <div className="px-4 py-4 text-center relative -mt-16 pb-8">
            {/* Avatar */}
            <div className="w-32 h-32 rounded-full overflow-hidden bg-white border-4 border-white mx-auto mb-4 flex-shrink-0 relative">
              <Image
                src={currentUser.avatar}
                alt={currentUser.name}
                fill
                className="object-cover"
              />
            </div>

            {/* Name and Username */}
            <h1 className="text-2xl font-bold text-gray-900">{currentUser.name}</h1>
            <p className="text-gray-600 text-sm">@{currentUser.username}</p>

            {/* Bio */}
            <p className="text-gray-700 text-sm mt-3 max-w-sm mx-auto">{currentUser.bio}</p>

            {/* Stats */}
            <div className="flex justify-center gap-8 my-4 py-4 border-y border-gray-200">
              <div>
                <div className="font-bold text-lg text-gray-900">{(currentUser.followers / 1000).toFixed(1)}K</div>
                <div className="text-xs text-gray-600">Followers</div>
              </div>
              <div>
                <div className="font-bold text-lg text-gray-900">{(currentUser.following / 1000).toFixed(1)}K</div>
                <div className="text-xs text-gray-600">Following</div>
              </div>
              <div>
                <div className="font-bold text-lg text-gray-900">24</div>
                <div className="text-xs text-gray-600">Posts</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 justify-center">
              <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition">
                <FiEdit size={18} />
                Edit Profile
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium rounded-lg transition">
                <FiShare size={18} />
                Share
              </button>
              <button className="p-2 bg-gray-100 hover:bg-gray-200 text-gray-900 rounded-lg transition">
                <FiMoreHorizontal size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="sticky top-14 bg-white border-b border-gray-200 mt-4">
          <div className="flex gap-8 px-4">
            {[
              { id: 'posts', label: 'Posts' },
              { id: 'saved', label: 'Saved' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`py-3 font-medium text-sm border-b-2 transition ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="mt-6 space-y-4">
          {activeTab === 'posts' ? (
            userPosts.length > 0 ? (
              userPosts.map((post) => <PostCard key={post.id} post={post} />)
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500">No posts yet</p>
              </div>
            )
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">No saved items yet</p>
            </div>
          )}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
