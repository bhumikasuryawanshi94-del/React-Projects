import { useEffect, useState } from 'react'
import MovieCard from '../components/MovieCard'
import { getMovies, searchMovies, getGenres, getMoviesByGenre } from '../services/api'

function Movies() {

  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [genres, setGenres] = useState([])
  const [selectedGenre, setSelectedGenre] = useState('')

  
  useEffect(() => {

    const fetchMovies = async () => {
      try {
        const data = await getMovies()
        setMovies(data)
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }

    fetchMovies()

  }, [])


  const fetchGenres = async () => {
  try {
    const data = await getGenres()
    setGenres(data)
  } catch (error) {
    console.log(error)
  }
}

fetchGenres()


  // Search movies
  const handleSearch = async () => {

    if (search.trim() === '') {
      try {
        setLoading(true)
        const data = await getMovies()
        setMovies(data)
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
      return
    }

    try {
      setLoading(true)
      const data = await searchMovies(search)
      setMovies(data)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }


  const handleGenre = async (genreId) => {
  try {
    setLoading(true)
    setSelectedGenre(genreId)
    setSearch('')

    if (genreId === '') {
      const data = await getMovies()
      setMovies(data)
    } else {
      const data = await getMoviesByGenre(genreId)
      setMovies(data)
    }

  } catch (error) {
    console.log(error)
  } finally {
    setLoading(false)
  }
}

  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold mb-6">
        Popular Movies
      </h1>

    
      <div className="flex gap-3 mb-6">

        <input
          type="text"
          placeholder="Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              handleSearch()
            }
          }}
          className="border border-gray-300 rounded-lg p-3 flex-1"
        />

        <div className="flex flex-wrap gap-3 mb-6">

          <button
            onClick={() => handleGenre('')}
            className={`px-4 py-2 rounded-lg ${
              selectedGenre === ''
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200'
            }`}
          >
            All
          </button>

          {genres.map((genre) => (
            <button
              key={genre.id}
              onClick={() => handleGenre(genre.id)}
              className={`px-4 py-2 rounded-lg ${
                selectedGenre === genre.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200'
              }`}
            >
              {genre.name}
            </button>
          ))}

        </div>


        <button
          onClick={handleSearch}
          className="bg-blue-600 text-white px-5 rounded-lg hover:bg-blue-700"
        >
          Search
        </button>

        <button
          onClick={() => {
            setSearch('')
            handleGenre('')
          }}
          className="bg-gray-500 text-white px-5 rounded-lg hover:bg-gray-600"
        >
          Clear
        </button>

      </div>

      {/* Movie List */}
      {loading ? (
        <h2 className="text-center mt-10 text-xl">
          Loading Movies...
        </h2>

        ) : movies.length === 0 ? (
        <div className="text-center mt-12">
          <h2 className="text-2xl font-bold text-gray-700">
            No Movies Found!
          </h2>

          <p className="text-gray-500 mt-2">
            Try searching with another movie name or selecting a different category.
          </p>
        </div>
         ): (
          
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}

    </div>
  )
}

export default Movies
