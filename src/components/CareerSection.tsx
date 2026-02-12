import React from 'react'

export const CareerSection: React.FC = () => {
  return (
    <section className="w-full py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gryffindor-900 to-gryffindor-800 dark:from-ravenclaw-900 dark:to-ravenclaw-800 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-hufflepuff-300 dark:text-hufflepuff-400 mb-6">
            ✨ The Sorting Hat's Assessment
          </h2>
          <p className="text-lg text-hufflepuff-200 dark:text-hufflepuff-300">Finance & Ambition: A Gryffindor's Heart</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Driven - House Points */}
          <div className="bg-gryffindor-700 dark:bg-ravenclaw-700 p-8 rounded-xl border-2 border-hufflepuff-400 hover:shadow-2xl hover:border-gryffindor-400 transition-all duration-300">
            <div className="text-4xl font-serif text-hufflepuff-400 mb-4">📖</div>
            <h3 className="text-xl font-semibold text-hufflepuff-300 mb-3">Ambition & Drive</h3>
            <p className="text-parchment-200 dark:text-parchment-300">
              Like a true Gryffindor, I chase excellence in finance. Strategy, not luck, is my Patronus.
            </p>
          </div>

          {/* Analytical - Spellcasting */}
          <div className="bg-gryffindor-700 dark:bg-ravenclaw-700 p-8 rounded-xl border-2 border-hufflepuff-400 hover:shadow-2xl hover:border-gryffindor-400 transition-all duration-300">
            <div className="text-4xl font-serif text-hufflepuff-400 mb-4">🪄</div>
            <h3 className="text-xl font-semibold text-hufflepuff-300 mb-3">Analytical Magic</h3>
            <p className="text-parchment-200 dark:text-parchment-300">
              Numbers are my incantations. I master them with precision and intention.
            </p>
          </div>

          {/* Stable - Balance */}
          <div className="bg-gryffindor-700 dark:bg-ravenclaw-700 p-8 rounded-xl border-2 border-hufflepuff-400 hover:shadow-2xl hover:border-gryffindor-400 transition-all duration-300">
            <div className="text-4xl font-serif text-hufflepuff-400 mb-4">⚔️</div>
            <h3 className="text-xl font-semibold text-hufflepuff-300 mb-3">Balance & Stability</h3>
            <p className="text-parchment-200 dark:text-parchment-300">
              I leave the cursed stress in the Forbidden Forest. Life balance is my greatest spell.
            </p>
          </div>
        </div>

        <div className="mt-12 bg-gryffindor-700 dark:bg-ravenclaw-700 p-8 rounded-xl border-l-4 border-hufflepuff-400 hover:shadow-xl transition-shadow">
          <p className="text-parchment-100 dark:text-parchment-200 text-lg italic">
            "Success is going from failure to failure without losing enthusiasm"
          </p>
          <p className="text-hufflepuff-300 dark:text-hufflepuff-400 text-sm mt-4">— Winston Churchill (Muggle Wisdom)</p>
        </div>
      </div>
    </section>
  )
}
