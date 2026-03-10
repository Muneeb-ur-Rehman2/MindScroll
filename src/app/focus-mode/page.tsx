'use client';

import Header from '@/components/common/Header';
import BottomNav from '@/components/common/BottomNav';
import PostCard from '@/components/feed/PostCard';
import { samplePosts } from '@/data/sampleData';
import { FiZap, FiActivity } from 'react-icons/fi';
import { useState, useEffect } from 'react';

export default function FocusModePage() {
  const [focusModeActive, setFocusModeActive] = useState(true);
  const [sessionTime, setSessionTime] = useState(0);

  // Simulate time passing
  useEffect(() => {
    if (!focusModeActive) return;
    const interval = setInterval(() => {
      setSessionTime((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [focusModeActive]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const focusPosts = samplePosts.filter((p) => p.reactions.learned > 500);

  return (
    <div className="bg-gradient-to-b from-blue-50 to-gray-50 min-h-screen">
      <Header title="Focus Mode" showSearch={false} />

      <main className="max-w-2xl mx-auto px-4 py-6 pb-24">
        {/* Focus Mode Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white mb-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <FiZap size={24} />
            <h1 className="text-2xl font-bold">Focus Mode Active</h1>
          </div>
          <p className="text-blue-100 mb-4">A calm, distraction-free experience for meaningful browsing</p>

          {/* Session Timer */}
          <div className="bg-white bg-opacity-20 rounded-lg p-4 mb-4 inline-block">
            <p className="text-xs text-blue-100 mb-1">Session Duration</p>
            <p className="text-4xl font-bold font-mono">{formatTime(sessionTime)}</p>
          </div>

          <div className="flex gap-2 justify-center">
            <button
              onClick={() => setFocusModeActive(!focusModeActive)}
              className="px-6 py-2 bg-white text-blue-600 font-medium rounded-lg hover:bg-blue-50 transition"
            >
              {focusModeActive ? 'Pause' : 'Resume'}
            </button>
            <button className="px-6 py-2 bg-white text-blue-600 font-medium rounded-lg hover:bg-blue-50 transition">
              Exit Focus Mode
            </button>
          </div>
        </div>

        {/* Focus Mode Features */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-white rounded-lg p-3 border border-gray-200">
            <div className="text-sm font-semibold text-gray-900 mb-1">🔇 No Notifications</div>
            <p className="text-xs text-gray-600">Stay focused without distractions</p>
          </div>
          <div className="bg-white rounded-lg p-3 border border-gray-200">
            <div className="text-sm font-semibold text-gray-900 mb-1">📹 No Autoplay</div>
            <p className="text-xs text-gray-600">Control what you watch</p>
          </div>
          <div className="bg-white rounded-lg p-3 border border-gray-200">
            <div className="text-sm font-semibold text-gray-900 mb-1">👁️ Clean UI</div>
            <p className="text-xs text-gray-600">Minimal visual clutter</p>
          </div>
          <div className="bg-white rounded-lg p-3 border border-gray-200">
            <div className="text-sm font-semibold text-gray-900 mb-1">🎯 Curated Feed</div>
            <p className="text-xs text-gray-600">Only quality content</p>
          </div>
        </div>

        {/* Settings */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <h2 className="font-bold text-gray-900 mb-3">Focus Settings</h2>
          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
              <span className="text-sm text-gray-700">Hide like counts and engagement metrics</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
              <span className="text-sm text-gray-700">Hide follower counts</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
              <span className="text-sm text-gray-700">Disable comments section</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
              <span className="text-sm text-gray-700">Disable notifications</span>
            </label>
          </div>
        </div>

        {/* Posts */}
        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <FiActivity size={20} />
          Curated Feed
        </h2>

        <div className="space-y-4">
          {focusPosts.slice(0, 3).map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
