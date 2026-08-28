import { useState } from 'react'

function MovieCard({ title, category, rating, image, onWatch }) {
  const [isFavorite, setIsFavorite] = useState(false)

  const getRatingColor = (rating) => {
    if (rating >= 9) return 'text-green-500'
    if (rating >= 7) return 'text-yellow-400'
    return 'text-red-500'
  }

  return (
    <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg w-full hover:scale-105 transition-transform duration-200">
      <div className="relative">
        <img src={image} alt={title} className="w-full h-80 object-cover" />
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-2 right-2 text-2xl bg-black/50 rounded-full w-9 h-9 flex items-center justify-center"
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>

      <div className="p-4 text-white">
        <h2 className="text-lg font-bold truncate">{title}</h2>
        <p className="text-sm text-gray-400">{category}</p>

        <div className="flex items-center justify-between mt-2">
          <span className={`font-semibold ${getRatingColor(rating)}`}>⭐ {rating}</span>
          <button
            onClick={onWatch}
            className="bg-red-600 hover:bg-red-700 text-white text-sm px-3 py-1 rounded-md"
          >
            Watch
          </button>
        </div>
      </div>
    </div>
  )
}

export default MovieCard