import React from 'react'

function ProductCard({product}) {

  return (
     <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl transition duration-300">


        <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full h-48 object-contain mb-4"
      />

      <h3 className="text-lg font-semibold text-gray-800 mb-2">
        {product.title}
      </h3>

      <p className="text-green-600 font-bold text-xl mb-2">
        ${product.price}
      </p>

      <p className="text-sm text-gray-500 capitalize">
        {product.category}
      </p>

      
    </div>
  )
}

export default ProductCard
