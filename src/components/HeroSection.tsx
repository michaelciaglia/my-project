import React from 'react'

export const HeroSection: React.FC = () => {
  return (
    <section className="w-full py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gryffindor-900 to-gryffindor-800 dark:from-slytherin-900 dark:to-slytherin-800 transition-colors duration-300 relative overflow-hidden">
      {/* Magical background effect */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-hufflepuff-400 rounded-full mix-blend-screen filter blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-gryffindor-500 rounded-full mix-blend-screen filter blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Photo Placeholder */}
        <div className="mb-12 flex justify-center">
          <div className="w-48 h-48 sm:w-64 sm:h-64 rounded-xl overflow-hidden shadow-2xl border-4 border-hufflepuff-400 hover:border-gryffindor-400 transition-colors duration-300">
            <img 
              src="/Images/PersonalMC.png" 
              alt="Michael Ciaglia" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-hufflepuff-300 dark:text-hufflepuff-400 mb-4 leading-tight drop-shadow-lg">
          Michael Ciaglia
        </h1>
        
        <p className="text-3xl md:text-4xl font-light text-hufflepuff-200 dark:text-hufflepuff-300 mb-6">
          ⚡ The Chosen One of Finance ⚡
        </p>
        
        <p className="text-lg md:text-xl text-hufflepuff-100 dark:text-parchment-300 mb-8 max-w-2xl mx-auto leading-relaxed">
          Welcome to my Wizarding Portfolio — where financial sorcery meets Italian culinary magic.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 rounded-lg font-semibold text-lg bg-gryffindor-500 text-parchment-50 hover:bg-gryffindor-600 dark:bg-hufflepuff-400 dark:text-gryffindor-900 dark:hover:bg-hufflepuff-300 transition-all duration-300 hover:shadow-lg transform hover:scale-105 border-2 border-hufflepuff-300">
            Enter the Wizarding World →
          </button>
        </div>
      </div>
    </section>
  )
}
