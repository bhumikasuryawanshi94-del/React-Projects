import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-8 py-5 flex justify-between items-center">

      <h2 className="text-2xl font-bold text-yellow-400">
        Movie Explorer
      </h2>

      <div className="flex gap-6">
        <Link to="/">Home</Link>
        <Link to="/movies">Movies</Link>
        <Link to="/about">About</Link>
      </div>

    </nav>
  )
}

export default Navbar

