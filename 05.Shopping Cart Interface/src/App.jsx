import { useState, useEffect } from 'react'
import ProductList from './components/ProductList'
import Cart from './components/Cart'

function App() {

const [products, setProducts] = useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState('')

const [cart, setCart] = useState([])


useEffect(() => {

  const fetchProducts = async () => {
    try {
      const response = await fetch(
        'https://dummyjson.com/products?limit=20'
      )

      if (!response.ok) {
        throw new Error('Failed to fetch products')
      }

      const data = await response.json()

      setProducts(data.products)

    } catch (error) {
      setError(error.message)

    } finally {
      setLoading(false)
    }
  }

  fetchProducts()

}, [])

 
const addToCart = (product) => {
  const existingProduct = cart.find(
    (item) => item.id === product.id
  )

  if (existingProduct) {
    setCart(
      cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    )
  } else {
    setCart([...cart, { ...product, quantity: 1 }])
  }
}


const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id))
}


const updateQuantity = (id, amount) => {
  setCart(
    cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + amount }
        : item
    )
  )
}

const totalPrice = cart.reduce(
  (total, item) => total + item.price * item.quantity,
  0
)

const cartCount = cart.reduce(
  (total, item) => total + item.quantity,
  0
)



  return (
    <div className="min-h-screen bg-gray-100 p-8">

      
  <div className="flex justify-between items-center mb-8">

    <h1 className="text-3xl font-bold">
      Shopping Cart
    </h1>

    <div className="bg-blue-600 text-white px-4 py-2 rounded-lg">
      Cart Items: {cartCount}
    </div>

  </div>

  <p className="text-gray-600 mb-6">
  Products Available: {products.length}
  </p>

      {loading ? (
          <p className="text-center text-xl">Loading products...</p>
        ) : error ? (
          <p className="text-center text-red-500">{error}</p>
        ) : (
          <ProductList
        products={products}
        addToCart={addToCart}
      />
      )}

      <Cart cart={cart} 
      removeFromCart={removeFromCart}
      updateQuantity={updateQuantity}
      totalPrice={totalPrice}
      />

    </div>
  )
}

export default App
