import React from 'react'
import { useNavigate } from 'react-router-dom'

function Home() {

  const navigate = useNavigate()

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 bg-gray-100">

      <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
        Welcome to Movie Explorer
      </h1>

      <p className="text-gray-600 text-lg max-w-2xl mb-8">
        Discover popular movies, search for your favourite films
        and explore detailed movie information all in one place.
      </p>

      <button
        onClick={() => navigate('/movies')}
        className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition"
      >
        Explore Movies
      </button>

    </div>
  )
}

export default Home
