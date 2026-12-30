import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-8 py-5 flex justify-between items-center">
      <h1 className="text-2xl font-bold">LearnHub</h1>

      <div className="flex gap-6">
        <Link to="/" className="hover:text-blue-400">
          Home
        </Link>

        <Link to="/" className="hover:text-blue-400">
          Courses
        </Link>

        <a href="#about" className="hover:text-blue-400">
          About
        </a>

        <a href="#contact" className="hover:text-blue-400">
          Contact
        </a>
      </div>
    </nav>
  )
}

export default Navbar
