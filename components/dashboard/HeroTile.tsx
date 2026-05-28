'use client';

import { motion } from 'framer-motion';
import { Flame, BookOpen } from 'lucide-react';
import { cardVariants } from '@/lib/animations';

export default function HeroTile() {
  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? 'Good Morning' : currentHour < 18 ? 'Good Afternoon' : 'Good Evening';
  const userName = 'Student';
  const streak = 7;

  return (
    <motion.section
      variants={cardVariants}
      className="md:col-span-2 lg:col-span-2 bg-gradient-to-br from-[#8b5cf6]/20 via-[#1a1a1a] to-[#3b82f6]/20 rounded-2xl p-8 border border-[#2a2a2a] grain-texture relative overflow-hidden"
    >
      {/* Background Glow - Enhanced */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#8b5cf6]/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#3b82f6]/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#10b981]/20 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-3xl lg:text-5xl font-bold mb-2">
              {greeting}, <span className="bg-gradient-to-r from-[#8b5cf6] via-[#3b82f6] to-[#10b981] bg-clip-text text-transparent animate-gradient">{userName}</span>
            </h1>
            <p className="text-gray-400 text-lg">Ready to continue your learning journey?</p>
          </div>
        </div>

        {/* Stats Row */}
        <div className="flex flex-wrap gap-4 mt-6">
          {/* Streak Badge */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500/20 to-red-500/20 backdrop-blur-sm px-5 py-3 rounded-xl border border-orange-500/30 shadow-lg shadow-orange-500/10"
          >
            <Flame size={24} className="text-orange-500" />
            <div>
              <div className="text-xs text-gray-400">Current Streak</div>
              <div className="text-lg font-bold text-white">{streak} days</div>
            </div>
          </motion.div>

          {/* Total Courses */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#8b5cf6]/20 to-[#3b82f6]/20 backdrop-blur-sm px-5 py-3 rounded-xl border border-[#8b5cf6]/30 shadow-lg shadow-[#8b5cf6]/10"
          >
            <BookOpen size={24} className="text-[#8b5cf6]" />
            <div>
              <div className="text-xs text-gray-400">Active Courses</div>
              <div className="text-lg font-bold text-white">4</div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
