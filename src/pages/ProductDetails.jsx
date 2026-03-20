import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'

// Product details page
function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // fetch data again instead of passing state (keeps it simple for now)
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data)
        setLoading(false)
      })
      .catch((err) => {
        console.error('Failed to fetch product details', err)
        setLoading(false)
      })
  }, [id])

  if (loading) {
    return <div className="text-center py-20 text-gray-500">Loading details...</div>
  }

  if (!product) {
    return <div className="text-center py-20 text-red-500">Product not found</div>
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link
        to="/"
        className="text-sm text-blue-600 dark:text-blue-400 hover:underline mb-8 inline-block"
      >
        &larr; Back to Products
      </Link>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 sm:p-8 flex flex-col md:flex-row gap-8 items-start">
        {/* improve UI later */}
        <div className="w-full md:w-1/2 flex justify-center bg-white p-4 rounded border dark:border-gray-700">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-96 object-contain"
          />
        </div>
        
        <div className="w-full md:w-1/2">
          <p className="text-xs text-gray-500 mb-2 uppercase tracking-wider">{product.category}</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4">
            {product.title}
          </h1>
          <p className="text-3xl text-blue-600 dark:text-blue-400 font-bold mb-6">
            ${product.price}
          </p>
          <div className="prose dark:prose-invert">
            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">Description</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              {product.description}
            </p>
          </div>
          
          <button className="mt-8 w-full sm:w-auto bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-blue-700 transition shadow">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
