import React from 'react';
import { motion } from 'motion/react';

const TodoItem = ({ todo, onDelete, onToggle, index }) => {
  return (
    <motion.div
      className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ delay: index * 0.05 }}
      layout
    >
      {/* Checkbox */}
      <motion.button
        onClick={() => onToggle(todo.id)}
        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
          todo.completed
            ? 'bg-green-500 border-green-500'
            : 'border-gray-300 hover:border-green-500'
        }`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {todo.completed && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-white text-sm font-bold"
          >
            ✓
          </motion.span>
        )}
      </motion.button>

      {/* Todo Text */}
      <div className="flex-1">
        <motion.p
          className={`transition-all ${
            todo.completed
              ? 'text-gray-400 line-through'
              : 'text-gray-800'
          }`}
          animate={{
            opacity: todo.completed ? 0.6 : 1,
          }}
        >
          {todo.title}
        </motion.p>
        <p className="text-xs text-gray-400 mt-1">{todo.createdAt}</p>
      </div>

      {/* Delete Button */}
      <motion.button
        onClick={() => onDelete(todo.id)}
        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
          />
        </svg>
      </motion.button>
    </motion.div>
  );
};

export default TodoItem;
