import React, { useState } from 'react';
import { motion } from 'motion/react';

const TodoForm = ({ onAdd }) => {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (input.trim() === '') {
      setError('Please enter a task');
      return;
    }

    onAdd(input.trim());
    setInput('');
    setError('');
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="mb-6"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setError('');
          }}
          placeholder="Add a new task..."
          className={`flex-1 px-4 py-3 rounded-lg border-2 transition-all focus:outline-none ${
            error
              ? 'border-red-400 focus:border-red-500 bg-red-50'
              : 'border-gray-300 focus:border-indigo-500 bg-white'
          }`}
        />
        <motion.button
          type="submit"
          className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Add
        </motion.button>
      </div>
      {error && (
        <motion.p
          className="text-red-500 text-sm mt-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {error}
        </motion.p>
      )}
    </motion.form>
  );
};

export default TodoForm;
