import { useParams, Link } from 'react-router-dom'

// Product details page - placeholder for now
function ProductDetails() {
  const { id } = useParams()

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <Link
        to="/"
        className="text-sm text-blue-600 dark:text-blue-400 hover:underline mb-6 inline-block"
      >
        ← Back to Products
      </Link>

      <p className="text-gray-400 dark:text-gray-500 mt-10 text-center">
        Product #{id} details coming soon...
      </p>
    </div>
  )
}

export default ProductDetails
