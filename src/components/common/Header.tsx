'use client';

import Link from 'next/link';
import { FiBell, FiSearch, FiSettings } from 'react-icons/fi';

interface HeaderProps {
  showSearch?: boolean;
  title?: string;
}

export default function Header({ showSearch = true, title = 'MindScroll' }: HeaderProps) {
  return (
    <header className="sticky top-0 bg-white border-b border-gray-200 z-30">
      <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
            <span className="text-white font-bold text-lg">✦</span>
          </div>
          <span className="font-bold text-lg hidden sm:inline">{title}</span>
        </Link>

        {showSearch && (
          <div className="flex-1 mx-4 relative hidden sm:block">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        )}

        <div className="flex items-center gap-3">
          <button className="p-2 hover:bg-gray-100 rounded-full transition">
            <FiBell size={20} />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full transition">
            <FiSettings size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
