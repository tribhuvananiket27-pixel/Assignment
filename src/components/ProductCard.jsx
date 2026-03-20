import { Link } from 'react-router-dom'

// individual product card
function ProductCard({ product }) {
  if (!product) return null

  return (
    <div 
      className="bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition p-4 flex flex-col border border-transparent dark:border-gray-700"
      style={{ minHeight: '320px' }} // small inline style for consistency
    >
      <div className="h-48 flex items-center justify-center p-2 bg-white rounded mb-3">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full object-contain"
        />
      </div>
      
      <p className="text-xs text-gray-400 dark:text-gray-500 mb-1 uppercase tracking-wide">
        {product.category}
      </p>
      
      <h2 className="text-sm font-medium text-gray-800 dark:text-gray-200 line-clamp-2 mb-2">
        {product.title}
      </h2>
      
      <p className="text-blue-600 dark:text-blue-400 font-bold mt-auto text-lg">
        ${product.price}
      </p>
      
      <Link
        to={`/product/${product.id}`}
        className="mt-4 text-center text-sm bg-blue-600 text-white font-medium py-2 rounded hover:bg-blue-700 transition"
      >
        View Details
      </Link>
    </div>
  )
}

export default ProductCard
