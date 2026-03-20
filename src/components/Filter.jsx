// Filter by category dropdown
// TODO later - maybe add multiple select

function Filter({ categories, selectedCategory, setSelectedCategory }) {
  return (
    <div className="mb-6">
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        className="w-full sm:w-auto border border-gray-300 dark:border-gray-600 rounded px-4 py-2 text-sm text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
      >
        <option value="">All Categories</option>
        {categories.map((cat, index) => (
          <option key={index} value={cat}>
            {cat.charAt(0).toUpperCase() + cat.slice(1)} {/* simple capitalize */}
          </option>
        ))}
      </select>
    </div>
  )
}

export default Filter
