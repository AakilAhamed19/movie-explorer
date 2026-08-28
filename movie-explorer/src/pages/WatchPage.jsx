import { useParams, useNavigate } from 'react-router-dom'
import movies from '../data/movies'

function WatchPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const movie = movies.find((m) => m.id === parseInt(id))

  if (!movie) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <p>Movie not found.</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg"
      >
        ← Back
      </button>

      <h1 className="text-2xl font-bold mb-4">{movie.title}</h1>

      <video
        src={movie.video}
        controls
        autoPlay
        className="w-full max-w-4xl mx-auto rounded-lg shadow-lg"
      />

      <div className="mt-4 max-w-4xl mx-auto">
        <p className="text-gray-400">{movie.category}</p>
        <p className="text-yellow-400">⭐ {movie.rating}</p>
      </div>
    </div>
  )
}

export default WatchPage