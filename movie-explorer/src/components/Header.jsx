function Header({ movieCount }) {
  return (
    <div className="text-center mb-6">
      <h1 className="text-3xl font-bold text-white">🎬 Movie Explorer</h1>
      <p className="text-gray-400 mt-1">{movieCount} Movies</p>
    </div>
  )
}

export default Header