import { Link } from 'react-router-dom'

// individual product card - placeholder for now
function ProductCard({ product }) {
  if (!product) return null

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 flex flex-col">
      <img
        src={product.image}
        alt={product.title}
        className="h-48 object-contain mb-3"
      />
      <h2 className="text-sm font-medium text-gray-700 dark:text-gray-200 line-clamp-2 mb-2">
        {product.title}
      </h2>
      <p className="text-blue-600 dark:text-blue-400 font-bold mt-auto">
        ${product.price}
      </p>
      <Link
        to={`/product/${product.id}`}
        className="mt-3 text-center text-sm bg-blue-600 text-white py-1.5 rounded hover:bg-blue-700 transition"
      >
        View Details
      </Link>
    </div>
  )
}

export default ProductCard
