'use client';

import { motion } from 'framer-motion';
import { cardVariants } from '@/lib/animations';
import { useState, useMemo } from 'react';

// Generate mock activity data with fixed values (no random)
const generateActivityData = () => {
  const data = [];
  // Fixed seed data for consistent server/client rendering
  const fixedCounts = [2, 4, 1, 0, 3, 2, 1, 4, 3, 2, 0, 1, 4, 2, 3, 1, 0, 2, 4, 3, 1, 2, 0, 4, 1, 3, 2, 0, 1, 4, 2, 3, 1, 0, 2];
  
  for (let week = 0; week < 7; week++) {
    for (let day = 0; day < 5; day++) {
      const index = week * 5 + day;
      data.push({
        week,
        day,
        count: fixedCounts[index],
        date: new Date(Date.now() - (week * 7 + day) * 24 * 60 * 60 * 1000).toLocaleDateString(),
      });
    }
  }
  return data;
};

export default function ActivityTile() {
  const [hoveredSquare, setHoveredSquare] = useState<{ date: string; count: number } | null>(null);
  const activityData = useMemo(() => generateActivityData(), []);

  const getIntensityColor = (count: number) => {
    const colors = [
      'bg-[#111111]', // 0 - no activity
      'bg-[#10b981]/20', // 1 - low
      'bg-[#10b981]/40', // 2 - medium
      'bg-[#10b981]/60', // 3 - high
      'bg-[#10b981]', // 4 - very high
    ];
    return colors[count] || colors[0];
  };

  return (
    <motion.section
      variants={cardVariants}
      className="bg-gradient-to-br from-[#1a1a1a] to-[#111111] rounded-2xl p-6 border border-[#2a2a2a] grain-texture relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#10b981]/20 rounded-full blur-3xl" />
      
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Activity</h3>
        <span className="text-xs text-gray-500 bg-[#10b981]/10 px-2 py-1 rounded-md">Last 35 days</span>
      </div>

      {/* Contribution Graph */}
      <div className="space-y-2">
        <div className="grid grid-cols-7 gap-1.5">
          {activityData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: index * 0.01,
                type: "spring",
                stiffness: 300,
                damping: 20,
              }}
              onMouseEnter={() => setHoveredSquare({ date: item.date, count: item.count })}
              onMouseLeave={() => setHoveredSquare(null)}
              className={`aspect-square rounded-sm cursor-pointer ${getIntensityColor(item.count)} hover:ring-2 hover:ring-[#10b981] transition-all border border-[#2a2a2a]/50`}
              whileHover={{ scale: 1.2 }}
            />
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-between text-xs text-gray-400 mt-4">
          <span>Less</span>
          <div className="flex items-center gap-1">
            {[0, 1, 2, 3, 4].map((level) => (
              <div
                key={level}
                className={`w-3 h-3 rounded-sm ${getIntensityColor(level)}`}
              />
            ))}
          </div>
          <span>More</span>
        </div>

        {/* Tooltip */}
        {hoveredSquare && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-3 bg-gradient-to-br from-[#10b981]/20 to-[#10b981]/10 rounded-lg border border-[#10b981]/30 text-sm backdrop-blur-sm"
          >
            <p className="text-gray-400 text-xs">{hoveredSquare.date}</p>
            <p className="text-white font-bold text-lg">
              {hoveredSquare.count} {hoveredSquare.count === 1 ? 'contribution' : 'contributions'}
            </p>
          </motion.div>
        )}
      </div>
    </motion.section>
  );
}
