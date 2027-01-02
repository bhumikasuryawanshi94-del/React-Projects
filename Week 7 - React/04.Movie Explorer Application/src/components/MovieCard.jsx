import React from 'react'
import { useNavigate } from 'react-router-dom'

function MovieCard({ movie }) {

  const navigate = useNavigate()

  return (
    <div
      onClick={() => navigate(`/movie/${movie.id}`)}
      className="bg-white rounded-lg shadow-md p-3 hover:scale-105 transition cursor-pointer"
    >

      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        className="w-full h-64 object-cover rounded"
      />

      <h2 className="font-bold text-lg mt-3">
        {movie.title}
      </h2>

      <p className="text-gray-500 mt-1">
        ⭐ {movie.vote_average.toFixed(1)}
      </p>

      <p className="text-sm text-gray-600 mt-2">
        {movie.release_date}
      </p>

    </div>
  )
}

export default MovieCard
