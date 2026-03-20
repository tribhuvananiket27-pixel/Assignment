import { useState, useEffect } from 'react'
import ProductCard from './ProductCard'
import SearchBar from './SearchBar'
import Filter from './Filter'

// ProductList - fetch and display products
function ProductList() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearchTerm] = useState('') // slightly inconsistent naming
  const [selectedCategory, setSelectedCategory] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 8

  const [error, setError] = useState(null)

  useEffect(() => {
    // fetching data with try-catch
    const fetchData = async () => {
      try {
        const res = await fetch('https://fakestoreapi.com/products')
        if (!res.ok) throw new Error('Network response was not ok')
        const data = await res.json()
        console.log('got data from api:', data) // debug log
        setItems(data)
        setLoading(false)
      } catch (err) {
        console.error('error fetching!', err)
        setError('Failed to load products. Please try again later.')
        setLoading(false)
      }
    }
    
    fetchData()
  }, [])

  // extract categories manually instead of using Set for human touch
  let allCategories = []
  items.forEach(function(item) {
    if (!allCategories.includes(item.category)) {
      allCategories.push(item.category)
    }
  })

  // filter logic (combined search and category)
  let filteredItems = items.filter(item => {
    // search filter
    let matchesSearch = item.title.toLowerCase().includes(search.toLowerCase())
    
    // category filter
    let matchesCategory = true
    if (selectedCategory !== '') {
      matchesCategory = item.category === selectedCategory
    }

    return matchesSearch && matchesCategory
  })

  // basic pagination logic
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage)

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-700 dark:text-gray-200 mb-4 sm:mb-0">
          All Products
        </h1>
        <div className="flex flex-col sm:flex-row gap-4">
          <SearchBar search={search} setSearchTerm={setSearchTerm} />
          <Filter 
            categories={allCategories} 
            selectedCategory={selectedCategory} 
            setSelectedCategory={setSelectedCategory} 
          />
        </div>
      </div>

      {error ? (
        <p className="text-red-500 text-center mt-20 text-lg">{error}</p>
      ) : loading ? (
        <p className="text-gray-500 text-center mt-20 text-lg">Loading products...</p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {currentItems.length === 0 ? (
              <p className="text-gray-500 col-span-full text-center py-10">No products found matching your search.</p>
            ) : (
              currentItems.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))
            )}
          </div>
          
          {/* simple pagination controls */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 mt-10">
              <button 
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded disabled:opacity-50"
              >
                Previous
              </button>
              <span className="text-gray-600 dark:text-gray-400">Page {currentPage} of {totalPages}</span>
              <button 
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default ProductList
