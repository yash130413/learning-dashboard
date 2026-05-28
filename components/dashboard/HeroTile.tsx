'use client';

import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';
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
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#8b5cf6]/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#3b82f6]/20 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10">
        <h1 className="text-3xl lg:text-4xl font-bold mb-2">
          {greeting}, <span className="bg-gradient-to-r from-[#8b5cf6] to-[#3b82f6] bg-clip-text text-transparent">{userName}</span>
        </h1>
        <p className="text-gray-400 mb-6">Ready to continue your learning journey?</p>

        {/* Streak Badge */}
        <div className="inline-flex items-center gap-2 bg-[#1a1a1a]/80 backdrop-blur-sm px-4 py-2 rounded-full border border-[#8b5cf6]/30">
          <Flame size={20} className="text-orange-500" />
          <span className="text-sm font-medium">
            <span className="text-white font-bold">{streak}</span> day streak
          </span>
        </div>
      </div>
    </motion.section>
  );
}
