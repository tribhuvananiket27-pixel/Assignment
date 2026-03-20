import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

// basic navbar, nothing fancy
function Navbar({ darkMode, setDarkMode }) {
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    // simple load of cart count
    const loadCart = () => {
      const cart = JSON.parse(localStorage.getItem('cart')) || []
      setCartCount(cart.length)
    }
    
    loadCart()
    
    // listen for simple custom event from ProductDetails
    window.addEventListener('cart_updated', loadCart)
    return () => window.removeEventListener('cart_updated', loadCart)
  }, [])

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-md px-6 py-4 flex items-center justify-between">
      <Link to="/" className="text-xl font-bold text-blue-600 dark:text-blue-400">
        🛒 ShopLite <span className="text-sm font-normal text-gray-500 ml-2">({cartCount} items)</span>
      </Link>

      <div className="flex items-center gap-4">
        <span className="text-gray-500 dark:text-gray-300 text-sm hidden sm:block">
          Products coming soon...
        </span>

        {/* dark mode toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="text-sm px-3 py-1 rounded-full border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
        >
          {darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>
    </nav>
  )
}

export default Navbar
