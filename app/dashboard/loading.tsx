'use client';

import { motion } from 'framer-motion';
import { skeletonVariants } from '@/lib/animations';

export default function Loading() {
  return (
    <div className="flex h-screen bg-[#0a0a0a]">
      {/* Sidebar Skeleton */}
      <motion.div
        variants={skeletonVariants}
        animate="pulse"
        className="hidden lg:block w-60 bg-[#111111] border-r border-[#2a2a2a] p-6"
      >
        <div className="h-8 bg-[#1a1a1a] rounded mb-8" />
        <div className="space-y-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-10 bg-[#1a1a1a] rounded" />
          ))}
        </div>
      </motion.div>

      {/* Main Content Skeleton */}
      <div className="flex-1 p-6 lg:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {/* Hero Tile Skeleton */}
          <motion.div
            variants={skeletonVariants}
            animate="pulse"
            className="md:col-span-2 lg:col-span-2 h-48 bg-[#1a1a1a] rounded-2xl"
          />

          {/* Course Card Skeletons */}
          {[1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              variants={skeletonVariants}
              animate="pulse"
              className="h-48 bg-[#1a1a1a] rounded-2xl"
            />
          ))}

          {/* Activity Tile Skeleton */}
          <motion.div
            variants={skeletonVariants}
            animate="pulse"
            className="h-48 bg-[#1a1a1a] rounded-2xl"
          />
        </div>
      </div>
    </div>
  );
}
