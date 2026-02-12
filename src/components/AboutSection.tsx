import React from 'react'

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="w-full py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-neutral-50 dark:bg-neutral-900 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-neutral-900 dark:text-neutral-50 mb-8">
          About This Project
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-serif font-semibold text-neutral-900 dark:text-neutral-50 mb-4">
              Philosophy
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
              My Project is built on the principle that financial tools should be simple, not complicated. We believe that clarity comes from minimalism.
            </p>
            <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Every feature is intentional. Every interaction is smooth. No clutter, no distractions—just you and your financial data.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-serif font-semibold text-neutral-900 dark:text-neutral-50 mb-4">
              Built With
            </h3>
            <ul className="space-y-3 text-neutral-600 dark:text-neutral-400">
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-warm-500 rounded-full"></span>
                React + TypeScript for robust, type-safe code
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-warm-500 rounded-full"></span>
                Vite for lightning-fast development and builds
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-warm-500 rounded-full"></span>
                Tailwind CSS for responsive, utility-first design
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-warm-500 rounded-full"></span>
                Modern CSS with flexbox and grid layouts
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-neutral-200 dark:border-neutral-700 pt-12">
          <h3 className="text-2xl font-serif font-semibold text-neutral-900 dark:text-neutral-50 mb-6">
            Design Principles
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-serif font-semibold text-neutral-900 dark:text-neutral-50 mb-2">
                Minimal
              </h4>
              <p className="text-neutral-600 dark:text-neutral-400 text-sm">
                Clean aesthetic with purposeful whitespace and muted colors.
              </p>
            </div>
            <div>
              <h4 className="font-serif font-semibold text-neutral-900 dark:text-neutral-50 mb-2">
                Responsive
              </h4>
              <p className="text-neutral-600 dark:text-neutral-400 text-sm">
                Perfect on mobile, tablet, and desktop with fluid layouts.
              </p>
            </div>
            <div>
              <h4 className="font-serif font-semibold text-neutral-900 dark:text-neutral-50 mb-2">
                Fast
              </h4>
              <p className="text-neutral-600 dark:text-neutral-400 text-sm">
                Optimized performance for instant load times and smooth interactions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
