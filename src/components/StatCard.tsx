import React from 'react'

interface StatProps {
  label: string
  value: string | number
  change?: {
    value: number
    positive: boolean
  }
}

export const StatCard: React.FC<StatProps> = ({ label, value, change }) => {
  return (
    <div className="card">
      <p className="text-neutral-600 dark:text-neutral-400 text-sm font-medium mb-2">
        {label}
      </p>
      <div className="flex items-baseline gap-2 mb-3">
        <span className="text-3xl md:text-4xl font-serif font-bold text-neutral-900 dark:text-neutral-50">
          {value}
        </span>
        {change && (
          <span className={`text-sm font-medium ${change.positive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
            {change.positive ? '↑' : '↓'} {Math.abs(change.value)}%
          </span>
        )}
      </div>
      <div className="h-1 bg-neutral-100 dark:bg-neutral-700 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-warm-400 to-warm-600 rounded-full" style={{ width: '65%' }}></div>
      </div>
    </div>
  )
}
