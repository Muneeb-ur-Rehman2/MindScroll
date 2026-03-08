'use client';

import { FiClock, FiX } from 'react-icons/fi';
import { useState } from 'react';

export default function BreakReminderCard() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200 p-4 mb-4 flex items-start gap-4">
      <div className="bg-blue-500 p-3 rounded-full flex-shrink-0">
        <FiClock className="text-white" size={24} />
      </div>
      <div className="flex-1">
        <h3 className="font-semibold text-gray-900 mb-1">Time for a break? 🌟</h3>
        <p className="text-sm text-gray-700 mb-3">
          You&apos;ve been scrolling for 20 minutes. Consider taking a moment to rest your eyes and
          stretch!
        </p>
        <div className="flex gap-2">
          <button className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded-lg transition">
            Take a Break
          </button>
          <button className="px-3 py-1 bg-white hover:bg-gray-100 text-gray-700 text-xs font-medium rounded-lg border border-gray-200 transition">
            Later
          </button>
        </div>
      </div>
      <button
        onClick={() => setIsVisible(false)}
        className="text-gray-400 hover:text-gray-600 flex-shrink-0"
      >
        <FiX size={20} />
      </button>
    </div>
  );
}
