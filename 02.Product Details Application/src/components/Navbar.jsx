import React from "react"

function Navbar() {
  return (
    <nav className="bg-slate-900 text-white px-8 py-5 flex justify-between items-center">

      <h1 className="text-2xl font-bold">
        🛍️ Product Store
      </h1>

      <div className="flex gap-8">
        <a href="/" className="hover:text-purple-400">
          Home
        </a>

        <a href="#" className="hover:text-purple-400">
          About
        </a>
      </div>

    </nav>
  )
}

export default Navbar