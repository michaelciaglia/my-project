import React from 'react'

interface CardProps {
  title: string
  description: string
  icon?: React.ReactNode
  className?: string
}

export const Card: React.FC<CardProps> = ({ title, description, icon, className = '' }) => {
  return (
    <div className={`card group hover:shadow-lg hover:-translate-y-1 transition-all duration-200 ${className}`}>
      {icon && (
        <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-warm-100 dark:bg-warm-900 text-warm-600 dark:text-warm-300 group-hover:bg-warm-200 dark:group-hover:bg-warm-800 transition-colors">
          {icon}
        </div>
      )}
      <h3 className="text-xl font-serif font-semibold text-neutral-900 dark:text-neutral-50 mb-2">
        {title}
      </h3>
      <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
        {description}
      </p>
    </div>
  )
}
