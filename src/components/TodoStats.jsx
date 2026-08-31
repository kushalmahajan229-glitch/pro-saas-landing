import React from 'react';
import { motion } from 'motion/react';

const TodoStats = ({ total, completed, active }) => {
  const stats = [
    { label: 'Total', value: total, color: 'blue', icon: '📊' },
    { label: 'Active', value: active, color: 'yellow', icon: '⏳' },
    { label: 'Completed', value: completed, color: 'green', icon: '✅' },
  ];

  return (
    <motion.div
      className="grid grid-cols-3 gap-4 mb-6"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          className={`bg-${stat.color}-50 border-l-4 border-${stat.color}-500 p-4 rounded-lg`}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 + index * 0.05 }}
          whileHover={{ scale: 1.05 }}
        >
          <div className="text-2xl mb-2">{stat.icon}</div>
          <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
          <p className={`text-3xl font-bold text-${stat.color}-600`}>
            {stat.value}
          </p>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default TodoStats;
