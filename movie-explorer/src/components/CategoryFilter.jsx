function CategoryFilter({ selectedCategory, setSelectedCategory }) {
  const categories = ['All', 'Action', 'Comedy', 'Sci-Fi', 'Drama']
 
  return (
    <div className="flex justify-center gap-3 mb-8 flex-wrap">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setSelectedCategory(cat)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            selectedCategory === cat
              ? 'bg-red-600 text-white'
              : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}

export default CategoryFilter