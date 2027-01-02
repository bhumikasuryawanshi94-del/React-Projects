import React from 'react'
import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getMovieDetails } from '../services/api'

function MovieDetails() {

  const { id } = useParams()
  const navigate = useNavigate()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)

  // Fetch selected movie details
  useEffect(() => {

    const fetchDetails = async () => {
      try {
        const data = await getMovieDetails(id)
        setMovie(data)
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }

    fetchDetails()

  }, [id])

  if (loading) {
    return <h2 className="text-center mt-10 text-xl">Loading Details...</h2>
  }

  if (!movie) {
    return <h2 className="text-center mt-10 text-xl">Movie not found.</h2>
  }

  return (
    <div className="max-w-5xl mx-auto p-8">

      <button
        onClick={() => navigate('/movies')}
        className="bg-blue-600 text-white px-5 py-2 rounded-lg mb-6 hover:bg-blue-700"
      >
        Back to Movies
      </button>

      <div className="grid md:grid-cols-2 gap-8">

        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="w-full rounded-lg shadow-lg"
        />

        <div>

          <h1 className="text-3xl font-bold mb-4">
            {movie.title}
          </h1>

          <p className="text-gray-600 mb-4">
            {movie.overview}
          </p>

          <p className="mb-2">
            ⭐ Rating: {movie.vote_average.toFixed(1)}
          </p>

          <p className="mb-2">
            Release Date: {movie.release_date}
          </p>

          <p className="mb-2">
            Runtime: {movie.runtime} minutes
          </p>

          <p className="mb-2">
            Genres: {movie.genres.map((genre) => genre.name).join(', ')}
          </p>

        </div>

      </div>

    </div>
  )
}

export default MovieDetails
