import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import DigitalClock from './components/DigitalClock';
import TimeZoneSelector from './components/TimeZoneSelector';
import ClockStats from './components/ClockStats';
import './Clock.css';

const Clock = () => {
  const [selectedTimeZones, setSelectedTimeZones] = useState([
    'America/New_York',
    'Europe/London',
    'Asia/Tokyo',
  ]);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const addTimeZone = (timeZone) => {
    if (!selectedTimeZones.includes(timeZone)) {
      setSelectedTimeZones([...selectedTimeZones, timeZone]);
    }
  };

  const removeTimeZone = (timeZone) => {
    setSelectedTimeZones(
      selectedTimeZones.filter((tz) => tz !== timeZone)
    );
  };

  const commonTimeZones = [
    { name: 'New York', zone: 'America/New_York', icon: '🗽' },
    { name: 'London', zone: 'Europe/London', icon: '🇬🇧' },
    { name: 'Tokyo', zone: 'Asia/Tokyo', icon: '🗾' },
    { name: 'Sydney', zone: 'Australia/Sydney', icon: '🦘' },
    { name: 'Dubai', zone: 'Asia/Dubai', icon: '🏙️' },
    { name: 'Singapore', zone: 'Asia/Singapore', icon: '🌴' },
    { name: 'Hong Kong', zone: 'Asia/Hong_Kong', icon: '🏙️' },
    { name: 'Toronto', zone: 'America/Toronto', icon: '🍁' },
    { name: 'São Paulo', zone: 'America/Sao_Paulo', icon: '🇧🇷' },
    { name: 'Moscow', zone: 'Europe/Moscow', icon: '🇷🇺' },
    { name: 'Los Angeles', zone: 'America/Los_Angeles', icon: '🌴' },
    { name: 'Bangkok', zone: 'Asia/Bangkok', icon: '🏛️' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-8 px-4">
      <motion.div
        className="max-w-6xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h1
            className="text-5xl font-bold text-white mb-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            🕐 Global Time Zone Clock
          </motion.h1>
          <motion.p
            className="text-gray-300 text-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Monitor time across the world in real-time
          </motion.p>
        </div>

        {/* Main Clocks Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, staggerChildren: 0.1 }}
        >
          {selectedTimeZones.map((timeZone, index) => (
            <motion.div
              key={timeZone}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <DigitalClock
                timeZone={timeZone}
                currentTime={currentTime}
                onRemove={() => removeTimeZone(timeZone)}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <ClockStats timeZones={selectedTimeZones} />

        {/* Time Zone Selector */}
        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            Add More Time Zones
          </h2>
          <TimeZoneSelector
            timeZones={commonTimeZones}
            selectedTimeZones={selectedTimeZones}
            onSelect={addTimeZone}
            onRemove={removeTimeZone}
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Clock;
