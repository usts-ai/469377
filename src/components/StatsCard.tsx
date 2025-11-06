import React from 'react';
import { motion } from 'framer-motion';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string;
  trendUp?: boolean;
  delay?: number;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon, trend, trendUp = true, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)' }}
      className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-4 sm:p-6 shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100"
    >
      <div className="flex items-start justify-between mb-3 sm:mb-4">
        <div className="flex-1">
          <p className="text-gray-500 text-xs sm:text-sm font-medium mb-1 sm:mb-2">{title}</p>
          <motion.h3
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: delay + 0.2 }}
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900"
          >
            {value}
          </motion.h3>
        </div>
        <motion.div
          whileHover={{ rotate: 360, scale: 1.2 }}
          transition={{ duration: 0.6 }}
          className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg"
        >
          <div className="text-white w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7">
            {icon}
          </div>
        </motion.div>
      </div>
      {trend && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: delay + 0.3 }}
          className={`flex items-center text-xs sm:text-sm font-medium ${trendUp ? 'text-green-600' : 'text-red-600'}`}
        >
          <svg
            className={`w-4 h-4 mr-1 ${trendUp ? '' : 'rotate-180'}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
          {trend}
        </motion.div>
      )}
    </motion.div>
  );
};

export default StatsCard;
