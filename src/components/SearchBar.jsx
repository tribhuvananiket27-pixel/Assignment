// SearchBar component
function SearchBar({ search, setSearchTerm }) {
  return (
    <div className="mb-6">
      {/* basic search for now */}
      <input
        type="text"
        value={search}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search by title..."
        className="w-full sm:w-96 border border-gray-300 dark:border-gray-600 rounded px-4 py-2 text-sm text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  )
}

export default SearchBar
