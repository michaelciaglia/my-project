import React from 'react'

interface NavbarProps {
  onHomeClick?: () => void
}

export const Navbar: React.FC<NavbarProps> = ({ onHomeClick }) => {
  return (
    <nav className="w-full bg-gradient-to-r from-gryffindor-900 to-ravenclaw-800 border-b border-hufflepuff-400 sticky top-0 z-50 transition-colors duration-300 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button
              onClick={onHomeClick}
              className="flex items-center gap-2 hover:opacity-75 transition-opacity"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-gradient-to-br from-hufflepuff-400 to-gryffindor-600 flex items-center justify-center border-2 border-parchment-100">
                <span className="text-gryffindor-900 font-serif font-bold text-lg">🎬</span>
              </div>
              <span className="hidden sm:inline text-lg md:text-xl font-serif font-semibold text-hufflepuff-300">
                FilmQuest
              </span>
            </button>
          </div>

          {/* Tagline */}
          <div className="hidden md:flex text-parchment-200 text-sm font-light">
            Discover. Visit. Create.
          </div>
        </div>
      </div>
    </nav>
  )
}
