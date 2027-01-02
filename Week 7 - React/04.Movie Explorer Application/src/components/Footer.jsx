import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-gray-900 text-white px-8 py-8 mt-10">

      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-2xl font-bold text-yellow-400">
          Movie Explorer
        </h2>

        <p className="text-gray-400 mt-2">
          Discover and explore your favourite movies.
        </p>

        <div className="flex justify-center gap-6 mt-5">
          <Link href="/" className="hover:text-yellow-400">
            Home
          </Link>

          <Link href="/movies" className="hover:text-yellow-400">
            Movies
          </Link>

          <Link href="/about" className="hover:text-yellow-400">
            About
          </Link>
        </div>

        <div className="border-t border-gray-700 mt-6 pt-5">
          <p className="text-sm text-gray-500">
            © 2027 Movie Explorer. All Rights Reserved.
          </p>
        </div>

      </div>

    </footer>
  )
}

export default Footer
