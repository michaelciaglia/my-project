import React from 'react'

export const AdventureSection: React.FC = () => {
  return (
    <section id="adventure" className="w-full py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-parchment-100 dark:bg-ravenclaw-900 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-ravenclaw-800 dark:text-hufflepuff-300 mb-6">
            🦅 The Grand Tour
          </h2>
          <p className="text-lg text-ravenclaw-700 dark:text-hufflepuff-200">A Ravenclaw's Quest for Knowledge & Adventure</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Hiking */}
          <div className="bg-ravenclaw-100 dark:bg-ravenclaw-700 p-8 rounded-xl border-2 border-hufflepuff-400 hover:border-gryffindor-400 transition-colors">
            <div className="text-5xl font-serif text-ravenclaw-700 dark:text-hufflepuff-300 mb-4">🏔️</div>
            <h3 className="text-2xl font-serif font-bold text-ravenclaw-800 dark:text-hufflepuff-300 mb-4">The Mountain Quest</h3>
            <p className="text-ravenclaw-700 dark:text-parchment-200 leading-relaxed mb-4">
              Mountain trails are my Forbidden Forest. There's magic in elevation, clarity in fresh air, and strength in the climb.
            </p>
            <p className="text-ravenclaw-700 dark:text-parchment-200 leading-relaxed">
              I'm fit, I'm ready for the next peak—literally and metaphorically.
            </p>
          </div>

          {/* Travel */}
          <div className="bg-hufflepuff-100 dark:bg-hufflepuff-700 p-8 rounded-xl border-2 border-hufflepuff-400 hover:border-gryffindor-400 transition-colors">
            <div className="text-5xl font-serif text-hufflepuff-800 dark:text-hufflepuff-300 mb-4">✈️</div>
            <h3 className="text-2xl font-serif font-bold text-hufflepuff-900 dark:text-hufflepuff-300 mb-4">World Wanderer</h3>
            <p className="text-hufflepuff-800 dark:text-parchment-200 leading-relaxed mb-4">
              Italy, Spain, Greece, Costa Rica—I collect magical moments, not things. I speak Italian fluently and cast spells in Spanish.
            </p>
            <p className="text-hufflepuff-800 dark:text-parchment-200 leading-relaxed">
              I'm always plotting the next adventure—and I'm looking for a co-pilot.
            </p>
          </div>
        </div>

        {/* Call to Adventure */}
        <div className="bg-gradient-to-r from-ravenclaw-800 to-slytherin-800 dark:from-slytherin-900 dark:to-ravenclaw-900 p-12 rounded-xl text-center border-2 border-hufflepuff-400 hover:shadow-2xl transition-shadow">
          <h3 className="text-3xl font-serif text-hufflepuff-300 dark:text-hufflepuff-400 mb-6">🗺️ Looking for a Co-Pilot</h3>
          <p className="text-xl text-parchment-100 dark:text-parchment-200 leading-relaxed max-w-2xl mx-auto">
            Next mission: <strong>European Summer</strong>. Hiking the Dolomites, eating fresh seafood in Croatia, wandering Rome at midnight. 
            <br className="hidden sm:block" />
            <em>Ready for the adventure?</em>
          </p>
        </div>
      </div>
    </section>
  )
}
