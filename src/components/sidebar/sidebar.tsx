'use client';

import React from 'react';
import Link from 'next/link';
import { Home, Wallet, CheckSquare, Wand2, Camera, Baby } from 'lucide-react';
import Image from 'next/image';

interface NavItem {
  label: string;
  icon: React.ReactNode;
  href: string;
  isActive?: boolean;
}

interface UserProfile {
  name: string;
  subtitle: string;
  avatar: string;
}

interface SidebarProps {
  activeItem?: string;
  userProfile?: UserProfile;
}

export default function Sidebar({ activeItem = 'dashboard', userProfile }: SidebarProps) {
  const navItems: NavItem[] = [
    {
      label: 'Dashboard',
      icon: <Home className="w-6 h-6" />,
      href: '/dashboard',
      isActive: activeItem === 'dashboard',
    },
    {
      label: 'Pregnancy',
      icon: <Baby  className="w-6 h-6" />,
      href: '/pregnancy',
      isActive: activeItem === 'pregnancy',
    },
    {
      label: 'Finance',
      icon: <Wallet className="w-6 h-6" />,
      href: '/finance',
      isActive: activeItem === 'finance',
    },
    {
      label: 'Tasks',
      icon: <CheckSquare className="w-6 h-6" />,
      href: '/tasks',
      isActive: activeItem === 'tasks',
    },
    {
      label: 'AI Assistant',
      icon: <Wand2 className="w-6 h-6" />,
      href: '/ai-assistant',
      isActive: activeItem === 'ai-assistant',
    },
    {
      label: 'Memories',
      icon: <Camera className="w-6 h-6" />,
      href: '/memories',
      isActive: activeItem === 'memories',
    },
  ];

  return (
    <aside className="w-full max-w-sm bg-slate-900 text-white flex flex-col h-screen">
      {/* Header */}
      <div className="px-6 py-8 border-b border-slate-800">
        <div className="flex items-center gap-3 mb-2">
          <div className="">
             <Image
          className="dark:invert"
          src="/logo.png"
          alt="Logo"
          width={50}
          height={50}
          priority
        />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Bloom</h1>
            <p className="text-sm text-slate-400">Family Assistant</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={`flex items-center gap-4 px-4 py-3 rounded-2xl transition-colors ${
              item.isActive
                ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white'
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            {item.icon}
            <span className="text-lg font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* User Profile */}
      {userProfile && (
        <div className="px-4 py-6 border-t border-slate-800">
          <Link
            href="/profile"
            className="flex items-center gap-4 px-4 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center font-bold text-white">
              {userProfile.avatar}
            </div>
            <div>
              <p className="font-semibold">{userProfile.name}</p>
              <p className="text-xs text-slate-400">{userProfile.subtitle}</p>
            </div>
          </Link>
        </div>
      )}
    </aside>
  );
}
