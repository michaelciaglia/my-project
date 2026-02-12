import React, { useState, useMemo } from 'react'
import { movies } from '../data/movies'

interface MovieSearchProps {
  onMovieSelect: (movieId: string) => void
}

export const MovieSearch: React.FC<MovieSearchProps> = ({ onMovieSelect }) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)

  const suggestions = useMemo(() => {
    if (!searchQuery.trim()) return []
    const query = searchQuery.toLowerCase()
    return movies.filter(movie =>
      movie.title.toLowerCase().includes(query)
    )
  }, [searchQuery])

  const handleSelect = (movieId: string) => {
    setSearchQuery('')
    setIsOpen(false)
    onMovieSelect(movieId)
  }

  return (
    <section className="w-full py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gryffindor-900 via-ravenclaw-800 to-slytherin-900 transition-colors duration-300 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-hufflepuff-400 rounded-full mix-blend-multiply filter blur-xl"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-gryffindor-400 rounded-full mix-blend-multiply filter blur-xl"></div>
        <div className="absolute bottom-10 left-1/2 w-72 h-72 bg-ravenclaw-400 rounded-full mix-blend-multiply filter blur-xl"></div>
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-hufflepuff-300 mb-6">
            🎬 FilmQuest
          </h1>
          <p className="text-xl md:text-2xl text-parchment-200 leading-relaxed">
            Discover filming locations and recreate iconic movie scenes in your own kitchen
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-8">
          <div className="flex items-center">
            <div className="flex-1 relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setIsOpen(true)
                }}
                onFocus={() => setIsOpen(true)}
                placeholder="Enter your favorite movie (e.g., Lord of the Rings, Harry Potter)..."
                className="w-full px-6 py-4 md:py-5 text-lg rounded-lg bg-parchment-50 text-ravenclaw-900 border-2 border-hufflepuff-400 focus:outline-none focus:border-gryffindor-400 transition-colors placeholder:text-ravenclaw-500"
              />
              <span className="absolute right-6 top-1/2 transform -translate-y-1/2 text-2xl">🔍</span>
            </div>
          </div>

          {/* Dropdown Suggestions */}
          {isOpen && suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-parchment-100 border-2 border-hufflepuff-400 rounded-lg shadow-2xl z-50 overflow-hidden">
              {suggestions.map((movie) => (
                <button
                  key={movie.id}
                  onClick={() => handleSelect(movie.id)}
                  className="w-full text-left px-6 py-3 hover:bg-hufflepuff-200 transition-colors border-b border-parchment-200 last:border-b-0"
                >
                  <div className="font-semibold text-ravenclaw-900">
                    {movie.title}
                  </div>
                  <div className="text-sm text-ravenclaw-700">
                    {movie.year} • {movie.description}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info Text */}
        <div className="text-center">
          <p className="text-parchment-200 text-sm md:text-base">
            ✨ Search for a movie to discover real filming locations and recipes from your favorite films
          </p>
        </div>
      </div>
    </section>
  )
}
