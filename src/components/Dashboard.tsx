import React from 'react'

export const Dashboard: React.FC = () => {
  return (
    <section id="dashboard" className="w-full py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-neutral-50 dark:bg-neutral-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-neutral-900 dark:text-neutral-50 mb-4">
            Dashboard Preview
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Get insights at a glance with our intuitive dashboard.
          </p>
        </div>

        {/* Mock Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-2">Total Balance</p>
            <p className="text-3xl font-serif font-bold text-neutral-900 dark:text-neutral-50">$12,458</p>
            <p className="text-sm text-green-600 dark:text-green-400 mt-2">↑ 12% from last month</p>
          </div>
          <div className="card">
            <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-2">Monthly Income</p>
            <p className="text-3xl font-serif font-bold text-neutral-900 dark:text-neutral-50">$5,200</p>
            <p className="text-sm text-green-600 dark:text-green-400 mt-2">↑ 5% growth</p>
          </div>
          <div className="card">
            <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-2">Monthly Expenses</p>
            <p className="text-3xl font-serif font-bold text-neutral-900 dark:text-neutral-50">$2,890</p>
            <p className="text-sm text-red-600 dark:text-red-400 mt-2">↑ 3% increase</p>
          </div>
          <div className="card">
            <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-2">Savings Rate</p>
            <p className="text-3xl font-serif font-bold text-neutral-900 dark:text-neutral-50">44%</p>
            <p className="text-sm text-green-600 dark:text-green-400 mt-2">↑ 8% improvement</p>
          </div>
        </div>

        {/* Chart Placeholder */}
        <div className="card">
          <h3 className="text-xl font-serif font-semibold text-neutral-900 dark:text-neutral-50 mb-6">
            Spending Trend
          </h3>
          <div className="h-64 bg-gradient-to-b from-warm-100 to-warm-50 dark:from-neutral-700 dark:to-neutral-800 rounded-lg flex items-end justify-around px-4 py-8">
            {[40, 55, 48, 65, 52, 70, 60].map((height, i) => (
              <div
                key={i}
                className="w-full max-w-[2rem] bg-gradient-to-t from-warm-500 to-warm-400 rounded-t-lg hover:opacity-80 transition-opacity"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
          <div className="flex justify-between mt-6 text-sm text-neutral-600 dark:text-neutral-400">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Sun</span>
          </div>
        </div>
      </div>
    </section>
  )
}
