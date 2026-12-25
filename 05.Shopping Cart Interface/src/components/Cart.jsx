import React from 'react'


function Cart({ cart, removeFromCart, updateQuantity, totalPrice }) {

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mt-10">

      <h2 className="text-2xl font-bold mb-6">
        Your Shopping Cart
      </h2>

      {cart.length === 0 ? (

        <div className="text-center py-10">
          <p className="text-5xl mb-3">🛒</p>
          <p className="text-gray-500 text-lg">
            Your cart is empty!
          </p>
          <p className="text-gray-400 text-sm mt-2">
            Add some products to get started.
          </p>
        </div>

      ) : (

        <div className="space-y-5">

          {cart.map((item) => (

            <div
              key={item.id}
              className="flex flex-col sm:flex-row items-center gap-5 border border-gray-200 rounded-xl p-4 hover:shadow-md transition"
            >

              {/* Product Image */}
              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-24 h-24 object-contain bg-gray-50 rounded-lg"
              />

              {/* Product Details */}
              <div className="flex-1 text-center sm:text-left">

                <h3 className="font-bold text-lg text-gray-800">
                  {item.title}
                </h3>

                <p className="text-gray-500 text-sm mt-1">
                  Price: ₹{item.price.toFixed(2)}
                </p>

                <p className="text-green-600 font-semibold mt-2">
                  Subtotal: ₹{(item.price * item.quantity).toFixed(2)}
                </p>

              </div>

              {/* Quantity Controls */}
              <div className="flex items-center gap-3">

                <button
                  onClick={() => updateQuantity(item.id, -1)}
                  disabled={item.quantity === 1}
                  className="w-8 h-8 bg-gray-200 rounded-lg font-bold disabled:opacity-40"
                >
                  -
                </button>

                <span className="font-bold text-lg">
                  {item.quantity}
                </span>

                <button
                  onClick={() => updateQuantity(item.id, 1)}
                  className="w-8 h-8 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700"
                >
                  +
                </button>

              </div>

              {/* Remove Button */}
              <button
                onClick={() => removeFromCart(item.id)}
                className="bg-red-100 text-red-600 px-4 py-2 rounded-lg hover:bg-red-200"
              >
                Remove
              </button>

            </div>

          ))}

          {/* Grand Total */}
          <div className="border-t pt-5 flex justify-between items-center">

            <h3 className="text-xl font-bold text-gray-800">
              Grand Total
            </h3>

            <p className="text-2xl font-bold text-blue-600">
              ₹{totalPrice.toFixed(2)}
            </p>

          </div>

        </div>

      )}

    </div>
  )
}

export default Cart
