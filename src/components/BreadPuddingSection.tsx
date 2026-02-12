import React from 'react'

export const BreadPuddingSection: React.FC = () => {
  return (
    <section className="w-full py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-hufflepuff-300 to-hufflepuff-200 dark:from-hufflepuff-900 dark:to-hufflepuff-800 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-hufflepuff-900 dark:text-parchment-100 mb-6">
            🍮 My Signature Potion
          </h2>
          <p className="text-2xl text-hufflepuff-800 dark:text-hufflepuff-300 font-light">Bread Pudding Elixir</p>
        </div>

        <div className="space-y-8">
          <div>
            <p className="text-lg text-hufflepuff-800 dark:text-parchment-100 leading-relaxed mb-6">
              <strong>I might work in finance, but I brew this with <em>pure wizarding magic</em>.</strong>
            </p>
            
            <p className="text-lg text-hufflepuff-800 dark:text-parchment-100 leading-relaxed mb-6">
              My bread pudding is legendary. Cubed brioche soaked in vanilla-infused custard, baked until golden, topped with a bourbon caramel sauce that shines like liquid gold. It's a Hufflepuff's masterpiece.
            </p>

            <p className="text-lg text-hufflepuff-800 dark:text-parchment-100 leading-relaxed mb-6">
              This dessert represents the duality within me: <strong>structure meets indulgence</strong>, <strong>precision meets passion</strong>, <strong>the Muggle finance world meets the wizarding culinary arts</strong>.
            </p>

            <p className="text-lg text-hufflepuff-800 dark:text-parchment-100 leading-relaxed mb-8">
              Every guest who tries it asks, <em>"Did you really make this?"</em> That's when I know I've cast the spell correctly.
            </p>

            <button className="px-8 py-3 bg-hufflepuff-700 dark:bg-gryffindor-600 text-parchment-50 hover:bg-hufflepuff-800 dark:hover:bg-gryffindor-700 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg border-2 border-hufflepuff-600 dark:border-gryffindor-500">
              🪄 Request the Secret Recipe
            </button>
          </div>
        </div>

        {/* The Philosophy */}
        <div className="bg-gryffindor-800 dark:bg-slytherin-800 p-12 rounded-xl text-center border-4 border-hufflepuff-600 hover:shadow-2xl transition-shadow mt-12">
          <h3 className="text-2xl font-serif text-hufflepuff-300 dark:text-hufflepuff-400 mb-4">✨ The Bread Pudding Philosophy ✨</h3>
          <p className="text-xl text-parchment-100 dark:text-parchment-200 italic leading-relaxed">
            "Dessert is the last thing your guests taste. <br className="hidden sm:block" /> Make it unforgettable. <br className="hidden sm:block" /> Make it legendary."
          </p>
        </div>
      </div>
    </section>
  )
}
