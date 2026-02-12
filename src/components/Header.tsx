import React from 'react'

interface HeaderProps {
  title: string
  subtitle?: string
}

export const Header: React.FC<HeaderProps> = ({ title, subtitle }) => {
  return (
    <header className="w-full bg-white dark:bg-neutral-800 border-b border-neutral-100 dark:border-neutral-700 sticky top-0 z-40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-neutral-900 dark:text-neutral-50 mb-2">
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            {subtitle}
          </p>
        )}
      </div>
    </header>
  )
}
