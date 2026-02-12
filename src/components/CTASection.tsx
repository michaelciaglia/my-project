import React from 'react'

export const CTASection: React.FC = () => {
  return (
    <section className="w-full py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-gryffindor-900 dark:bg-slytherin-950 transition-colors duration-300">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-hufflepuff-400 mb-8">
          🪄 Send A Raven
        </h2>
        
        <p className="text-lg md:text-xl text-parchment-200 mb-12 max-w-2xl mx-auto leading-relaxed">
          No Expelliarmus. No Confundus. Just genuine conversation.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Recommendation */}
          <div className="bg-ravenclaw-700 dark:bg-ravenclaw-800 p-8 rounded-xl hover:shadow-xl transition-shadow border-2 border-hufflepuff-400">
            <div className="text-4xl mb-4">🗺️</div>
            <h3 className="text-xl font-semibold text-hufflepuff-300 mb-3">Next Destination?</h3>
            <p className="text-parchment-200 mb-4">
              Where should my next adventure be? Recommend a place you think I'll love.
            </p>
            <button className="text-hufflepuff-400 hover:text-hufflepuff-300 font-semibold">
              Send a recommendation →
            </button>
          </div>

          {/* Recipe */}
          <div className="bg-hufflepuff-600 dark:bg-hufflepuff-700 p-8 rounded-xl hover:shadow-xl transition-shadow border-2 border-hufflepuff-400">
            <div className="text-4xl mb-4">🍮</div>
            <h3 className="text-xl font-semibold text-parchment-100 mb-3">Want the Recipe?</h3>
            <p className="text-parchment-100 mb-4">
              The legendary bread pudding. The enchanted pasta. Ask for my culinary spellbook.
            </p>
            <button className="text-parchment-100 hover:text-parchment-200 font-semibold">
              Ask for the recipe →
            </button>
          </div>

          {/* Social */}
          <div className="bg-ravenclaw-700 dark:bg-ravenclaw-800 p-8 rounded-xl hover:shadow-xl transition-shadow border-2 border-hufflepuff-400">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-xl font-semibold text-hufflepuff-300 mb-3">Follow the Tale</h3>
            <p className="text-parchment-200 mb-4">
              Travel chronicles, mountain peaks, and kitchen magic on social media.
            </p>
            <button className="text-hufflepuff-400 hover:text-hufflepuff-300 font-semibold">
              Find me on socials →
            </button>
          </div>
        </div>

        {/* Direct Contact */}
        <div className="bg-hufflepuff-500 dark:bg-hufflepuff-600 text-gryffindor-900 p-12 rounded-xl mb-8 border-2 border-parchment-100 hover:shadow-2xl transition-shadow">
          <p className="text-lg font-semibold mb-4">
            Prefer Muggle contact?
          </p>
          <a href="mailto:hello@michaelciaglia.com" className="text-2xl font-bold hover:underline">
            hello@michaelciaglia.com
          </a>
          <p className="text-sm mt-4 opacity-85">
            I read every message. The thoughtful ones get responses.
          </p>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-8 flex-wrap">
          <a href="#" className="text-hufflepuff-400 hover:text-hufflepuff-300 text-lg font-semibold transition-colors">
            Instagram
          </a>
          <a href="#" className="text-hufflepuff-400 hover:text-hufflepuff-300 text-lg font-semibold transition-colors">
            LinkedIn
          </a>
          <a href="#" className="text-hufflepuff-400 hover:text-hufflepuff-300 text-lg font-semibold transition-colors">
            Twitter
          </a>
        </div>
      </div>
    </section>
  )
}
