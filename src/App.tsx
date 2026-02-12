import { useState } from 'react'
import { Navbar } from './components/Navbar'
import { MovieSearch } from './components/MovieSearch'
import { MovieResults } from './components/MovieResults'
import { Footer } from './components/Footer'
import { getMovieById } from './data/movies'

function App() {
  const [selectedMovieId, setSelectedMovieId] = useState<string | null>(null)
  const selectedMovie = selectedMovieId ? getMovieById(selectedMovieId) : null

  return (
    <div className="w-full min-h-screen bg-white transition-colors duration-300">
      <Navbar onHomeClick={() => setSelectedMovieId(null)} />
      
      {selectedMovie ? (
        <>
          <MovieResults 
            movie={selectedMovie} 
            onBack={() => setSelectedMovieId(null)} 
          />
          <Footer
            links={[
              { label: 'Privacy', href: '#' },
              { label: 'Terms', href: '#' },
              { label: 'Contact', href: '#' },
            ]}
          />
        </>
      ) : (
        <>
          <MovieSearch onMovieSelect={setSelectedMovieId} />
          <Footer
            links={[
              { label: 'Privacy', href: '#' },
              { label: 'Terms', href: '#' },
              { label: 'Contact', href: '#' },
            ]}
          />
        </>
      )}
    </div>
  )
}

export default App
