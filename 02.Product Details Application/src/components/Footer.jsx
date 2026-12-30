import React from 'react'

function Footer() {
  return (
    <footer className="bg-slate-900 text-white px-8 py-8 ">

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-5 mb-5">

        <div>
          <h2 className="text-xl font-bold">
            🛍️ Product Store
          </h2>

          <p className="text-gray-400 text-sm mt-2">
            Find the best products at the best prices.
          </p>
        </div>

        <div className="text-gray-400 text-sm text-center">
          <p>Home | About | Products</p>
          <p className="mt-2">
            © 2026 Product Store. All Rights Reserved.
          </p>
        </div>

      </div>

    </footer>
  )
}

export default Footer