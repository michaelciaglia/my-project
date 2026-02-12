import React from 'react'
import { useTheme } from '../context/ThemeContext'

export const ThemeToggle: React.FC = () => {
  const { isDark, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      className="relative inline-flex items-center justify-center w-12 h-12 rounded-full bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-warm-500 focus:ring-offset-2 dark:focus:ring-offset-neutral-900"
      aria-label="Toggle theme"
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDark ? (
        <svg className="w-6 h-6 text-warm-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
        </svg>
      ) : (
        <svg className="w-6 h-6 text-warm-500" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l-2.121-2.121a4 4 0 00-5.656 0l2.121 2.121a6 6 0 008.485-8.485l-2.121 2.121a4 4 0 010 5.656l2.121 2.121a6 6 0 000 8.485zM9 16a1 1 0 011-1h1a1 1 0 011 1v1a1 1 0 11-2 0v-1zm4-4a1 1 0 01-1 1h-1a1 1 0 11 0-2h1a1 1 0 011 1zm0-5a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM4 9a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1z" clipRule="evenodd" />
        </svg>
      )}
    </button>
  )
}
