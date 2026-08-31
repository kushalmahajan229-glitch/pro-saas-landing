# Todo App with Local Storage

A modern, fully-functional todo list application built with React, Vite, Motion animations, and Tailwind CSS. All data is persisted to your browser's local storage.

## Features

✨ **Core Functionality**
- ✅ Add, complete, and delete tasks
- 💾 Local storage persistence (data saved even after browser closes)
- 🎯 Filter tasks (All, Active, Completed)
- 📊 Real-time statistics dashboard
- 🗑️ Clear all completed tasks at once

🎨 **User Experience**
- Smooth animations with Motion
- Responsive design (mobile, tablet, desktop)
- Beautiful gradient UI with Tailwind CSS
- Visual feedback for user interactions
- Error handling for empty inputs
- Timestamps for each task
- Empty state messaging

## Getting Started

### Prerequisites
- Node.js (v16+)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/kushalmahajan229-glitch/pro-saas-landing.git
cd pro-saas-landing

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

## Technology Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Motion** - Smooth animations
- **Tailwind CSS** - Utility-first CSS framework
- **Local Storage API** - Browser data persistence

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── TodoForm.jsx      # Add new tasks
│   │   ├── TodoList.jsx      # Display all tasks
│   │   ├── TodoItem.jsx      # Individual task item
│   │   └── TodoStats.jsx     # Statistics dashboard
│   ├── hooks/
│   │   └── useLocalStorage.js # Custom hook for persistence
│   ├── App.jsx               # Main app component
│   ├── index.css             # Global styles
│   └── main.jsx              # Entry point
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## How Local Storage Works

The app uses a custom `useLocalStorage` hook that:
1. Reads initial data from browser's localStorage
2. Automatically saves changes whenever todos are updated
3. Restores data on page reload
4. Handles JSON serialization/deserialization

```javascript
const [todos, setTodos] = useLocalStorage('todos', []);
```

## Usage

1. **Add a Task**: Type in the input field and click "Add" or press Enter
2. **Complete a Task**: Click the checkbox next to a task
3. **Delete a Task**: Click the trash icon
4. **Filter Tasks**: Use the filter buttons (All, Active, Completed)
5. **Clear Completed**: Click the red button to remove all completed tasks
6. **Your data persists**: Close and reopen the browser - your tasks are still there!

## Customization

### Change Colors
Edit `tailwind.config.js` to change the color scheme:
```javascript
theme: {
  colors: {
    primary: '#your-color',
  }
}
```

### Add More Features
- Task priorities
- Due dates
- Categories/tags
- Local notifications
- Task editing
- Dark mode

## Browser Support

Works on all modern browsers that support:
- ES6 JavaScript
- Local Storage API
- CSS Grid and Flexbox

## License

MIT - Feel free to use this project for personal or commercial purposes.

## Contributing

Contributions are welcome! Feel free to submit pull requests.

---

**Made with ❤️ using React, Vite, and Motion**
