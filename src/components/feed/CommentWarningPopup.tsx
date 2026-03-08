'use client';

import { FiAlertCircle, FiX } from 'react-icons/fi';

interface CommentWarningPopupProps {
  onClose: () => void;
}

export default function CommentWarningPopup({ onClose }: CommentWarningPopupProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-sm w-full overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-100 to-red-100 px-6 py-4 flex items-start gap-4">
          <div className="bg-amber-500 p-3 rounded-full flex-shrink-0">
            <FiAlertCircle className="text-white" size={24} />
          </div>
          <div>
            <h2 className="font-bold text-lg text-gray-900">Tone Check</h2>
            <p className="text-sm text-gray-700 mt-1">Let&apos;s keep conversations respectful</p>
          </div>
          <button
            onClick={onClose}
            className="ml-auto p-1 hover:bg-white hover:bg-opacity-50 rounded-full transition"
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-6">
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-900 mb-2">Your comment:</label>
            <textarea
              placeholder="Type your comment here..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
            />
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
            <p className="text-xs font-semibold text-red-900 mb-2">⚠️ Potential concerns detected:</p>
            <ul className="text-xs text-red-800 space-y-1">
              <li>• Aggressive language detected</li>
              <li>• Consider the impact of this tone</li>
            </ul>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-6">
            <p className="text-xs font-semibold text-green-900 mb-2">✨ Suggested rewrite:</p>
            <p className="text-xs text-green-800 italic">
              &quot;I would respectfully disagree. Here&apos;s another perspective...&quot;
            </p>
          </div>

          <div className="space-y-2">
            <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium py-2 rounded-lg transition">
              Use Suggestion
            </button>
            <button
              onClick={onClose}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition"
            >
              Post as is
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
          <p className="text-xs text-gray-600 text-center">
            Being kind doesn&apos;t diminish your point. 💙
          </p>
        </div>
      </div>
    </div>
  );
}
