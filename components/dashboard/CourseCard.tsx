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
      className="bg-[#1a1a1a] rounded-2xl p-6 border border-[#2a2a2a] grain-texture relative overflow-hidden group"
    >
      <motion.div variants={hoverVariants} className="absolute inset-0 rounded-2xl" />

      {/* Content */}
      <div className="relative z-10">
        {/* Icon */}
        <div className="w-12 h-12 bg-[#8b5cf6]/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#8b5cf6]/30 transition-colors">
          <Icon size={24} className="text-[#8b5cf6]" />
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold mb-4 line-clamp-2">{title}</h3>

        {/* Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400">Progress</span>
            <span className="text-white font-medium">{progress}%</span>
          </div>

          {/* Progress Bar */}
          <div className="h-2 bg-[#111111] rounded-full overflow-hidden">
            <motion.div
              custom={progress}
              variants={progressBarVariants}
              initial="hidden"
              animate="visible"
              className="h-full bg-gradient-to-r from-[#8b5cf6] to-[#3b82f6] rounded-full"
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
}
