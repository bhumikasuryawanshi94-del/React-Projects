import React from 'react'
import products from '../data/products'
import { Link } from 'react-router-dom'

function ProductList() {
  return (
    <div className="min-h-screen bg-gray-100 px-8 py-10">

      <h1 className="text-3xl font-bold text-center mb-3">
        Our Products
      </h1>

      <p className="text-gray-500 text-center mb-10">
        Explore our latest collection
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
          >

            <img
              src={product.image}
              alt={product.name}
              className="w-full h-52 object-fit-cover"
            />

            <div className="p-5">

              <h2 className="text-xl font-bold mb-2">
                {product.name}
              </h2>

              <p className="text-gray-500 mb-3">
                {product.category}
              </p>

              <p className="text-purple-600 text-lg font-bold mb-5">
                ₹{product.price.toLocaleString('en-IN')}
              </p>

              <Link to={`/products/${product.id}`}
              className="block text-center w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition"
              >View Details
              </Link>

            </div>
          </div>
        ))}

      </div>
    </div>
  )
}

export default ProductList