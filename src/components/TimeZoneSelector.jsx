import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const TimeZoneSelector = ({
  timeZones,
  selectedTimeZones,
  onSelect,
  onRemove,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTimeZones = timeZones.filter(
    (tz) =>
      tz.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tz.zone.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      {/* Search Box */}
      <motion.div
        className="mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <input
          type="text"
          placeholder="Search time zones..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none transition-colors"
        />
      </motion.div>

      {/* Time Zones Grid */}
      <motion.div
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <AnimatePresence>
          {filteredTimeZones.map((tz, index) => {
            const isSelected = selectedTimeZones.includes(tz.zone);
            return (
              <motion.button
                key={tz.zone}
                onClick={() => {
                  if (isSelected) {
                    onRemove(tz.zone);
                  } else {
                    onSelect(tz.zone);
                  }
                }}
                className={`p-4 rounded-lg transition-all text-sm font-medium border-2 ${
                  isSelected
                    ? 'bg-blue-600 border-blue-400 text-white'
                    : 'bg-slate-800 border-slate-700 text-gray-300 hover:border-blue-500'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ delay: index * 0.02 }}
              >
                <div className="text-lg mb-1">{tz.icon}</div>
                <div className="font-semibold">{tz.name}</div>
                <div className="text-xs text-gray-400 mt-1">
                  {isSelected ? '✓ Added' : 'Add'}
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default TimeZoneSelector;
