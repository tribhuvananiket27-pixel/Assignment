import { useState, useEffect } from 'react'
import ProductCard from './ProductCard'

// ProductList - fetch and display products
function ProductList() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // fetching data
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => {
        console.log('got data from api:', data) // debug log
        setItems(data)
        setLoading(false)
      })
      .catch((err) => {
        console.error('error fetching!', err)
        setLoading(false)
      })
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold text-gray-700 dark:text-gray-200 mb-6">
        All Products
      </h1>

      {loading ? (
        <p className="text-gray-500 text-center mt-20 text-lg">Loading products...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      )}
    </div>
  )
}

export default ProductList
