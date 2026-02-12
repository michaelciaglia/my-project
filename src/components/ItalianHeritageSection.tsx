import React from 'react'

export const ItalianHeritageSection: React.FC = () => {
  return (
    <section id="italian" className="w-full py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-parchment-100 dark:bg-slytherin-900 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-slytherin-700 dark:text-hufflepuff-300 mb-6">
            🐍 La Dolce Vita: A Slytherin's Cunning
          </h2>
          <p className="text-lg text-slytherin-600 dark:text-hufflepuff-200">Italian Heritage & Ambition</p>
        </div>

        {/* The Language */}
        <div className="mb-12">
          <h3 className="text-3xl font-serif font-bold text-slytherin-700 dark:text-hufflepuff-300 mb-4">
            La Lingua Italiana 🗣️
          </h3>
          <p className="text-lg text-slytherin-600 dark:text-parchment-200 leading-relaxed mb-4">
            Speaking Italian is a charm offensive. It's not just a language—it's pure wizarding persuasion. Passion, warmth, and calculated charm.
          </p>
          <p className="text-lg text-slytherin-600 dark:text-parchment-200 leading-relaxed">
            I speak fluent Italian. In the wizarding world, that makes me dangerous. In the Muggle world, it opens doors.
          </p>
          <p className="text-2xl font-serif text-slytherin-700 dark:text-hufflepuff-400 mt-6 italic">
            "Quando in Italia, vivo come un italiano."
          </p>
        </div>

        {/* Fresh Pasta */}
        <div className="mb-12">
          <h3 className="text-3xl font-serif font-bold text-slytherin-700 dark:text-hufflepuff-300 mb-4">
            ✨ Fresh Pasta from Scratch
          </h3>
          <p className="text-lg text-slytherin-600 dark:text-parchment-200 leading-relaxed mb-4">
            Real pasta is made with your hands: soft, dusted <em>flour</em>, golden <em>egg yolks</em>, and patience. This is culinary sorcery.
          </p>
          <p className="text-lg text-slytherin-600 dark:text-parchment-200 leading-relaxed mb-4">
            I learned from my nonna. Rolling the dough by hand, getting flour under my fingernails—it's meditation mastering an ancient craft.
          </p>
          <ul className="text-lg text-slytherin-600 dark:text-parchment-200 space-y-2">
            <li>🍝 Tagliatelle al ragù</li>
            <li>🍝 Fettuccine alfredo (the <em>real</em> version)</li>
            <li>🍝 Ravioli filled with ricotta & spinach</li>
            <li>🍝 Pappardelle with wild mushrooms</li>
          </ul>
        </div>

        {/* Key Insight */}
        <div className="bg-slytherin-700 dark:bg-slytherin-800 border-2 border-hufflepuff-400 p-8 rounded-xl hover:shadow-xl transition-shadow">
          <p className="text-lg text-parchment-100 dark:text-parchment-200 leading-relaxed">
            <strong>The magic of Italian culture is in the <em>intentionality</em>.</strong> Italians don't rush. They don't eat at their desks. They sit, they talk, they enjoy. That's true power—and that's how I live.
          </p>
        </div>
      </div>
    </section>
  )
}
