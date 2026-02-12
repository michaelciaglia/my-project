import React from 'react'
import { Movie } from '../data/movies'

interface MovieResultsProps {
  movie: Movie
  onBack: () => void
}

export const MovieResults: React.FC<MovieResultsProps> = ({ movie, onBack }) => {
  return (
    <div className="w-full bg-parchment-50 transition-colors duration-300">
      {/* Header with Back Button */}
      <div className="w-full bg-gradient-to-r from-gryffindor-900 to-ravenclaw-800 px-4 sm:px-6 lg:px-8 py-8 transition-colors">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-hufflepuff-300 mb-2">
              {movie.title}
            </h1>
            <p className="text-hufflepuff-200">
              {movie.year} • {movie.description}
            </p>
          </div>
          <button
            onClick={onBack}
            className="px-6 py-3 bg-hufflepuff-400 hover:bg-hufflepuff-300 text-ravenclaw-900 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg transform hover:scale-105 border-2 border-hufflepuff-500"
          >
            ← New Search
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Cool Facts */}
        <section className="mb-20">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gryffindor-900 mb-4 flex items-center gap-3">
              ⭐ Cool Facts
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {movie.coolFacts.map((fact, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl border-2 border-gryffindor-400 hover:border-hufflepuff-400 hover:shadow-lg transition-all duration-300 p-6"
              >
                <div className="flex gap-4">
                  <div className="text-4xl flex-shrink-0">💡</div>
                  <p className="text-ravenclaw-700 leading-relaxed">
                    {fact}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Film-Grab Link */}
        <section className="mb-20">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-ravenclaw-900 mb-4 flex items-center gap-3">
              🎞️ Browse Movie Stills
            </h2>
            <p className="text-lg text-ravenclaw-700">
              Explore high-quality stills from {movie.title} on Film-Grab
            </p>
          </div>

          <a
            href={movie.filmGrabUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gradient-to-r from-slytherin-700 to-ravenclaw-700 hover:from-slytherin-600 hover:to-ravenclaw-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-lg transform hover:scale-105 border-2 border-hufflepuff-400"
          >
            Visit Film-Grab →
          </a>
        </section>

        {/* Soundtrack Links */}
        <section className="mb-20">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gryffindor-900 mb-4 flex items-center gap-3">
              🎵 Official Soundtrack
            </h2>
            <p className="text-lg text-ravenclaw-700">
              Listen to the iconic score on your favorite platform
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {movie.soundtrackLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-br from-hufflepuff-200 to-gryffindor-200 hover:from-hufflepuff-300 hover:to-gryffindor-300 rounded-xl border-2 border-hufflepuff-400 hover:border-gryffindor-400 p-8 text-center transition-all duration-300 hover:shadow-lg transform hover:scale-105 group"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                  {link.platform === 'Spotify' && '🎧'}
                  {link.platform === 'Apple Music' && '🎵'}
                  {link.platform === 'YouTube Music' && '▶️'}
                </div>
                <h3 className="text-xl font-semibold text-ravenclaw-900 group-hover:text-gryffindor-900 transition-colors">
                  {link.platform}
                </h3>
                <p className="text-sm text-ravenclaw-700 mt-2">
                  Listen Now →
                </p>
              </a>
            ))}
          </div>
        </section>

        {/* Letterboxd Reviews */}
        <section className="mb-20">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slytherin-900 mb-4 flex items-center gap-3">
              ⭐ Read Reviews
            </h2>
            <p className="text-lg text-ravenclaw-700">
              See what the community thinks on Letterboxd
            </p>
          </div>

          <a
            href={movie.letterboxdUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gradient-to-r from-ravenclaw-600 to-slytherin-600 hover:from-ravenclaw-700 hover:to-slytherin-700 text-white px-10 py-5 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-lg transform hover:scale-105 border-2 border-hufflepuff-400"
          >
            View on Letterboxd →
          </a>
        </section>

        {/* Merchandise */}
        <section className="mb-20">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-hufflepuff-900 mb-4 flex items-center gap-3">
              🛍️ Official Merchandise
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {movie.merchandiseLinks.map((merch, idx) => (
              <a
                key={idx}
                href={merch.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-xl border-2 border-hufflepuff-400 hover:border-gryffindor-400 hover:shadow-lg transition-all duration-300 p-6 group"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-serif font-bold text-gryffindor-900 group-hover:text-hufflepuff-600 transition-colors">
                    {merch.name}
                  </h3>
                  <span className="text-2xl">🔗</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 bg-ravenclaw-200 text-ravenclaw-900 rounded-full text-sm font-semibold">
                    {merch.type}
                  </span>
                  <span className="text-hufflepuff-600 font-semibold group-hover:text-gryffindor-600 transition-colors">
                    Shop →
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Filming Locations */}
        <section className="mb-20">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gryffindor-900 mb-4 flex items-center gap-3">
              📍 Filming Locations
            </h2>
            <p className="text-lg text-ravenclaw-700">
              Visit the real places where {movie.title} was filmed
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {movie.fillingLocations.map((location, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl border-2 border-gryffindor-400 hover:border-hufflepuff-400 hover:shadow-lg transition-all duration-300 p-6 overflow-hidden group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-gryffindor-900 mb-1">
                      {location.name}
                    </h3>
                    <p className="text-sm text-ravenclaw-600 font-medium">
                      🌍 {location.location}, {location.country}
                    </p>
                  </div>
                  <span className="text-3xl group-hover:scale-110 transition-transform">📸</span>
                </div>

                <p className="text-ravenclaw-700 mb-4 leading-relaxed">
                  {location.description}
                </p>

                <div className="bg-hufflepuff-100 rounded-lg p-4 border-l-4 border-hufflepuff-400">
                  <p className="text-sm text-ravenclaw-800">
                    <strong>Scene:</strong> {location.sceneDescription}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Recipes */}
        <section>
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slytherin-900 mb-4 flex items-center gap-3">
              🍽️ Iconic Recipes
            </h2>
            <p className="text-lg text-ravenclaw-700">
              Recreate these dishes inspired by {movie.title}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {movie.recipes.map((recipe, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl border-2 border-hufflepuff-400 hover:border-slytherin-400 hover:shadow-lg transition-all duration-300 p-6 overflow-hidden group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-hufflepuff-900 mb-2">
                      {recipe.name}
                    </h3>
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="px-3 py-1 bg-hufflepuff-200 text-hufflepuff-900 rounded-full text-xs font-semibold">
                        {recipe.difficulty}
                      </span>
                      <span className="px-3 py-1 bg-ravenclaw-200 text-ravenclaw-900 rounded-full text-xs font-semibold">
                        {recipe.cuisine}
                      </span>
                      <span className="px-3 py-1 bg-gryffindor-200 text-gryffindor-900 rounded-full text-xs font-semibold">
                        Serves {recipe.servings}
                      </span>
                    </div>
                  </div>
                  <span className="text-3xl group-hover:scale-110 transition-transform">👨‍🍳</span>
                </div>

                <p className="text-ravenclaw-700 mb-4 leading-relaxed">
                  {recipe.description}
                </p>

                <div className="bg-slytherin-100 rounded-lg p-4 border-l-4 border-slytherin-400">
                  <p className="text-sm font-semibold text-slytherin-900 mb-2">
                    Key Ingredients:
                  </p>
                  <ul className="text-sm text-slytherin-800 space-y-1">
                    {recipe.keyIngredients.map((ingredient, i) => (
                      <li key={i}>✓ {ingredient}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <div className="mt-20 bg-gradient-to-r from-hufflepuff-300 to-gryffindor-400 rounded-xl p-8 md:p-12 text-center border-2 border-hufflepuff-500 hover:shadow-2xl transition-shadow">
          <h3 className="text-3xl font-serif font-bold text-ravenclaw-900 mb-4">
            🌟 Ready for Your Adventure?
          </h3>
          <p className="text-lg text-ravenclaw-800 mb-6 max-w-2xl mx-auto">
            Plan a trip to these filming locations, try making these recipes at home, or grab some official merchandise. Either way, you're bringing your favorite movie to life!
          </p>
          <button
            onClick={onBack}
            className="px-8 py-4 bg-ravenclaw-900 hover:bg-ravenclaw-800 text-hufflepuff-300 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-lg transform hover:scale-105 border-2 border-ravenclaw-800"
          >
            🎬 Search Another Movie
          </button>
        </div>
      </div>
    </div>
  )
}
