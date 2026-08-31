import React from 'react';
import { motion } from 'motion/react';

const DigitalClock = ({ timeZone, currentTime, onRemove }) => {
  // Format time in specific timezone
  const formatTimeInZone = (date, timezone) => {
    try {
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: timezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
      return formatter.format(date);
    } catch (e) {
      return 'Invalid';
    }
  };

  // Get timezone abbreviation and offset
  const getTimeZoneInfo = (timezone) => {
    try {
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: timezone,
        timeZoneName: 'short',
      });
      const parts = formatter.formatToParts(currentTime);
      const tzPart = parts.find((p) => p.type === 'timeZoneName');
      return tzPart ? tzPart.value : timezone;
    } catch (e) {
      return timezone.split('/').pop();
    }
  };

  // Get timezone offset
  const getOffsetInHours = (timezone) => {
    try {
      const utcDate = new Date(
        currentTime.toLocaleString('en-US', { timeZone: 'UTC' })
      );
      const tzDate = new Date(
        currentTime.toLocaleString('en-US', { timeZone: timezone })
      );
      const offset = (tzDate - utcDate) / (1000 * 60 * 60);
      const sign = offset >= 0 ? '+' : '';
      return `${sign}${offset}`;
    } catch (e) {
      return 'UTC';
    }
  };

  const time = formatTimeInZone(currentTime, timeZone);
  const tzAbbrev = getTimeZoneInfo(timeZone);
  const offset = getOffsetInHours(timeZone);
  const cityName = timeZone.split('/').pop().replace(/_/g, ' ');

  return (
    <motion.div
      className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 shadow-2xl border border-slate-700 hover:border-blue-500 transition-colors relative overflow-hidden"
      whileHover={{ scale: 1.02, borderColor: '#3b82f6' }}
      transition={{ type: 'spring', stiffness: 300, damping: 10 }}
    >
      {/* Background glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/0 to-blue-500/0 opacity-0 group-hover:opacity-10 transition-opacity"></div>

      {/* Close button */}
      <motion.button
        onClick={onRemove}
        className="absolute top-4 right-4 p-2 bg-red-500/20 hover:bg-red-500/40 text-red-400 rounded-lg transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        title="Remove timezone"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </motion.button>

      <div className="relative z-10">
        {/* City Name */}
        <motion.div className="mb-4">
          <h3 className="text-sm font-semibold text-gray-400 time-zone-badge">
            {cityName}
          </h3>
          <p className="text-xs text-gray-500 mt-1">{timeZone}</p>
        </motion.div>

        {/* Digital Time Display */}
        <motion.div
          className="mb-6"
          animate={{ opacity: [1, 0.8, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="text-5xl md:text-6xl font-bold text-blue-400 digital-time font-mono tracking-wider">
            {time}
          </div>
        </motion.div>

        {/* Timezone Info */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-400">{tzAbbrev}</span>
          </div>
          <motion.span
            className="text-sm font-semibold text-green-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            UTC {offset}
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
};

export default DigitalClock;
