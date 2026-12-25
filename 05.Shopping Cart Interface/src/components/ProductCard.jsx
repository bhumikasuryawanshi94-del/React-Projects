import React from 'react'

function ProductCard({ product, addToCart }) {

  return (
    <div className="bg-white rounded-lg shadow-md p-4">

      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full h-48 object-contain mb-4"
      />

      <h2 className="text-xl font-bold mb-2">
        {product.title}
      </h2>

      <p className="text-gray-600 text-sm mb-2">
        {product.description}
      </p>

      <p className="font-bold text-lg mb-2">
        ₹{product.price}
      </p>

      <p className="text-yellow-500 mb-4">
        ⭐ {product.rating}
      </p>

      <button
        onClick={() => addToCart(product)}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Add to Cart
      </button>

    </div>
  )
}

export default ProductCard

