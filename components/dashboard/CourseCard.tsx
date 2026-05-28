'use client';

import { motion } from 'framer-motion';
import { Code, Palette, Database, BookOpen, LucideIcon } from 'lucide-react';
import { cardVariants, hoverVariants, progressBarVariants } from '@/lib/animations';

interface CourseCardProps {
  title: string;
  progress: number;
  iconName: string;
}

const iconMap: Record<string, LucideIcon> = {
  Code,
  Palette,
  Database,
  BookOpen,
};

export default function CourseCard({ title, progress, iconName }: CourseCardProps) {
  const Icon = iconMap[iconName] || BookOpen;

  return (
    <motion.article
      variants={cardVariants}
      initial="rest"
      whileHover="hover"
      className="bg-gradient-to-br from-[#1a1a1a] to-[#111111] rounded-2xl p-6 border border-[#2a2a2a] grain-texture relative overflow-hidden group cursor-pointer"
    >
      <motion.div variants={hoverVariants} className="absolute inset-0 rounded-2xl" />
      
      {/* Gradient Overlay on Hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#8b5cf6]/0 to-[#3b82f6]/0 group-hover:from-[#8b5cf6]/10 group-hover:to-[#3b82f6]/10 transition-all duration-500 rounded-2xl" />

      {/* Content */}
      <div className="relative z-10">
        {/* Icon with Glow */}
        <div className="relative mb-4">
          <div className="absolute inset-0 bg-[#8b5cf6]/30 rounded-xl blur-xl group-hover:bg-[#8b5cf6]/50 transition-all" />
          <div className="relative w-14 h-14 bg-gradient-to-br from-[#8b5cf6]/30 to-[#3b82f6]/30 rounded-xl flex items-center justify-center group-hover:from-[#8b5cf6]/40 group-hover:to-[#3b82f6]/40 transition-all border border-[#8b5cf6]/20">
            <Icon size={28} className="text-[#8b5cf6] group-hover:text-[#3b82f6] transition-colors" />
          </div>
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold mb-1 line-clamp-2 group-hover:text-[#8b5cf6] transition-colors">{title}</h3>
        <p className="text-xs text-gray-500 mb-4">Continue learning</p>

        {/* Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400 text-xs">Progress</span>
            <span className="text-white font-bold text-sm bg-[#8b5cf6]/20 px-2 py-1 rounded-md">{progress}%</span>
          </div>

          {/* Progress Bar with Glow */}
          <div className="relative">
            <div className="h-2.5 bg-[#111111] rounded-full overflow-hidden border border-[#2a2a2a]">
              <motion.div
                custom={progress}
                variants={progressBarVariants}
                initial="hidden"
                animate="visible"
                className="h-full bg-gradient-to-r from-[#8b5cf6] via-[#3b82f6] to-[#10b981] rounded-full relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
              </motion.div>
            </div>
            {/* Progress Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#8b5cf6]/20 to-[#3b82f6]/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>
      </div>
    </motion.article>
  );
}
