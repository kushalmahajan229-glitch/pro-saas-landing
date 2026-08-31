import React from 'react';
import { motion } from 'motion/react';

const ClockStats = ({ timeZones }) => {
  const stats = [
    {
      label: 'Time Zones',
      value: timeZones.length,
      icon: '🌍',
      color: 'blue',
    },
    {
      label: 'Active Clocks',
      value: timeZones.length,
      icon: '🕐',
      color: 'green',
    },
    {
      label: 'Global Coverage',
      value: Math.min(100, timeZones.length * 20),
      icon: '📍',
      color: 'purple',
      unit: '%',
    },
  ];

  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-3 gap-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          className={`bg-gradient-to-br from-${stat.color}-900/30 to-${stat.color}-800/10 border border-${stat.color}-700/30 rounded-lg p-6 hover:border-${stat.color}-500/50 transition-colors`}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 + index * 0.1 }}
          whileHover={{ scale: 1.05 }}
        >
          <div className="text-3xl mb-3">{stat.icon}</div>
          <p className="text-gray-400 text-sm font-medium mb-2">{stat.label}</p>
          <motion.div
            className={`text-4xl font-bold text-${stat.color}-400`}
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {stat.value}{stat.unit || ''}
          </motion.div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default ClockStats;
