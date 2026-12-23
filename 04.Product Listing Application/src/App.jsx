import { useState, useEffect } from 'react'
import ProductCard from './components/ProductCard'
import CategoryFilter from './components/CategoryFilter'


function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  useEffect(() => {
    
    const fetchProducts = async () => {

      try {
        const response = await fetch(
          'https://fakestoreapi.com/products'
        )

        if (!response.ok) {
          throw new Error('Failed to fetch products')
        }

        const data = await response.json()

        setProducts(data)

      } catch (err) {
        setError(err.message)

      } finally {
        setLoading(false)
      }

    }
    fetchProducts()
  }, [])

    
const categories = [
  ...new Set(products.map((product) => product.category))
]

const filteredProducts =
  selectedCategory === 'all'
    ? products
    : products.filter(
        (product) => product.category === selectedCategory
      )

return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
      Product Listing Application
      </h1>

    <div className="max-w-7xl mx-auto">

    <CategoryFilter
      categories={categories}
      selectedCategory={selectedCategory}
      setSelectedCategory={setSelectedCategory}
    />

    {loading && (
        <h2 className="text-center text-xl text-blue-600 mt-10">
          Loading products...
        </h2>
    )}

    {error && (
        <h2 className="text-center text-red-600 mt-10">
          {error}
        </h2>
    )}

    {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">

          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

      </div>
    )}
    </div>

  </div>  
    
  )
}

export default App
