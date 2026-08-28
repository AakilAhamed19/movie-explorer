import { useState } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import Header from './components/Header'
import MovieCard from './components/MovieCard'
import SearchBar from './components/SearchBar'
import CategoryFilter from './components/CategoryFilter'
import WatchPage from './pages/WatchPage'
import movies from './data/movies'

function HomePage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const navigate = useNavigate()

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || movie.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-black p-6">
      <Header movieCount={filteredMovies.length} />
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <CategoryFilter selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center">
        {filteredMovies.map((movie) => (
          <MovieCard
            key={movie.id}
            id={movie.id}
            title={movie.title}
            category={movie.category}
            rating={movie.rating}
            image={movie.image}
            onWatch={() => navigate(`/watch/${movie.id}`)}
          />
        ))}
      </div>

      {filteredMovies.length === 0 && (
        <p className="text-center text-gray-500 mt-10">No movies found.</p>
      )}
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/watch/:id" element={<WatchPage />} />
    </Routes>
  )
}

export default App