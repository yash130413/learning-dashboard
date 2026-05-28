'use client';

import { motion } from 'framer-motion';
import { containerVariants } from '@/lib/animations';

interface BentoGridProps {
  children: React.ReactNode;
}

export default function BentoGrid({ children }: BentoGridProps) {
  return (
    <motion.main
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex-1 p-6 lg:p-8 overflow-auto"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 auto-rows-fr">
        {children}
      </div>
    </motion.main>
  );
}
