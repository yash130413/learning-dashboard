'use client';

import { Home, BookOpen, TrendingUp, Settings, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { icon: Home, label: 'Dashboard', href: '/dashboard' },
  { icon: BookOpen, label: 'Courses', href: '/dashboard/courses' },
  { icon: TrendingUp, label: 'Progress', href: '/dashboard/progress' },
  { icon: Settings, label: 'Settings', href: '/dashboard/settings' },
];

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('Dashboard');

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-[#1a1a1a] rounded-lg border border-[#2a2a2a]"
        aria-label="Toggle menu"
      >
        {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <motion.nav
        initial={false}
        animate={{
          width: isCollapsed ? '80px' : '240px',
        }}
        className="hidden lg:flex flex-col bg-gradient-to-b from-[#111111] to-[#0a0a0a] border-r border-[#2a2a2a] h-screen sticky top-0 transition-all duration-300 backdrop-blur-xl"
      >
        {/* Logo & Collapse Button */}
        <div className="p-6 flex items-center justify-between border-b border-[#2a2a2a] relative">
          <div className="absolute inset-0 bg-gradient-to-r from-[#8b5cf6]/5 to-[#3b82f6]/5" />
          {!isCollapsed && (
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-xl font-bold bg-gradient-to-r from-[#8b5cf6] via-[#3b82f6] to-[#10b981] bg-clip-text text-transparent relative z-10"
            >
              Learn
            </motion.h2>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 hover:bg-[#8b5cf6]/20 rounded-lg transition-colors relative z-10 border border-transparent hover:border-[#8b5cf6]/30"
            aria-label="Toggle sidebar"
          >
            <Menu size={20} className="text-gray-400 hover:text-[#8b5cf6] transition-colors" />
          </button>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.label;

            return (
              <motion.button
                key={item.label}
                onClick={() => setActiveItem(item.label)}
                className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors relative ${isActive ? 'text-white' : 'text-gray-400 hover:text-white'}`}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 bg-gradient-to-r from-[#8b5cf6]/20 to-[#3b82f6]/20 rounded-lg border border-[#8b5cf6]/40 shadow-lg shadow-[#8b5cf6]/20"
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  />
                )}
                <Icon size={20} className="relative z-10 flex-shrink-0" />
                {!isCollapsed && (
                  <span className="relative z-10 text-sm font-medium">
                    {item.label}
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>
      </motion.nav>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              className="lg:hidden fixed inset-0 bg-black/60 z-40"
            />

            {/* Mobile Menu */}
            <motion.nav
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="lg:hidden fixed left-0 top-0 bottom-0 w-64 bg-gradient-to-b from-[#111111] to-[#0a0a0a] border-r border-[#2a2a2a] z-50 flex flex-col backdrop-blur-xl"
            >
              <div className="p-6 border-b border-[#2a2a2a]">
                <h2 className="text-xl font-bold bg-gradient-to-r from-[#8b5cf6] to-[#3b82f6] bg-clip-text text-transparent">
                  Learning Dashboard
                </h2>
              </div>

              <div className="flex-1 p-4 space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeItem === item.label;

                  return (
                    <button
                      key={item.label}
                      onClick={() => {
                        setActiveItem(item.label);
                        setIsMobileOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors relative ${isActive ? 'text-white bg-[#8b5cf6]/20 border border-[#8b5cf6]/30' : 'text-gray-400 hover:text-white hover:bg-[#1a1a1a]'}`}
                    >
                      <Icon size={20} />
                      <span className="text-sm font-medium">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
