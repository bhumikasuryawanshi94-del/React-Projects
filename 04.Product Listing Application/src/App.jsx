import { useState, useEffect } from 'react'
import ProductCard from './components/ProductCard'
import CategoryFilter from './components/CategoryFilter'


function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [totalProducts, setTotalProducts] = useState(0)
  const [categories, setCategories] = useState([])
  

  const [currentPage, setCurrentPage] = useState(1)
  const productsPerPage = 10

  useEffect(() => {
    
    
const fetchProducts = async () => {

  try {
    setLoading(true)
    setError('')

    const skip = (currentPage - 1) * productsPerPage

    const url =
    selectedCategory === 'all'
    ? `https://dummyjson.com/products?limit=${productsPerPage}&skip=${skip}`
    : `https://dummyjson.com/products/category/${selectedCategory}?limit=${productsPerPage}&skip=${skip}`

const response = await fetch(url)

    if (!response.ok) {
      throw new Error('Failed to fetch products')
    }

    const data = await response.json()

    setProducts(data.products)
    setTotalProducts(data.total)

  } catch (err) {
    setError(err.message)

  } finally {
    setLoading(false)
  }

}
    fetchProducts()

  }, [currentPage, selectedCategory])


  useEffect(() => {

  const fetchCategories = async () => {

    try {
      const response = await fetch(
        'https://dummyjson.com/products/category-list'
      )

      const data = await response.json()

      setCategories(data)

    } catch (err) {
      console.log(err.message)
    }

  }

  fetchCategories()

}, [])

const totalPages = Math.ceil(totalProducts / productsPerPage)

const handleNext = () => {
  if (currentPage < totalPages) {
    setCurrentPage(currentPage + 1)
  }
}

const handlePrevious = () => {
  if (currentPage > 1) {
    setCurrentPage(currentPage - 1)
  }
}
    

const filteredProducts = products

return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
      Product Listing Application
      </h1>

    <div className="max-w-7xl mx-auto">

    <CategoryFilter
    categories={categories}
    selectedCategory={selectedCategory}
    setSelectedCategory={(category) => {
    setSelectedCategory(category)
    setCurrentPage(1)
  }}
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


    

<div className="flex justify-center items-center gap-4 mt-8">

  <button
    onClick={handlePrevious}
    disabled={currentPage === 1}
    className="bg-blue-600 text-white px-5 py-2 rounded-lg disabled:bg-gray-400"
  >
    Previous
  </button>

  <span className="font-semibold text-gray-700">
    Page {currentPage} / {totalPages}
  </span>

  <button
    onClick={handleNext}
    disabled={currentPage === totalPages}
    className="bg-blue-600 text-white px-5 py-2 rounded-lg disabled:bg-gray-400"
  >
    Next
  </button>

</div>


</div>    
  )
}

export default App
