'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiHome, FiTv, FiUsers, FiBookmark, FiUser } from 'react-icons/fi';
import clsx from 'clsx';

const navItems = [
  { href: '/', icon: FiHome, label: 'Home' },
  { href: '/reels', icon: FiTv, label: 'Reels' },
  { href: '/communities', icon: FiUsers, label: 'Communities' },
  { href: '/collections', icon: FiBookmark, label: 'Saved' },
  { href: '/profile/current', icon: FiUser, label: 'Profile' },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40">
      <div className="flex justify-around items-center h-16 max-w-2xl mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                'flex flex-col items-center justify-center w-12 h-12 text-xs transition-colors',
                isActive ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'
              )}
            >
              <Icon size={24} />
              <span className="text-xs mt-0.5 font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
