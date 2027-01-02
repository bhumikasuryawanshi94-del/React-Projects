const API_URL = "https://api.themoviedb.org/3"
const TOKEN = import.meta.env.VITE_TMDB_ACCESS_TOKEN?.trim()

// Get popular movies
export const getMovies = async () => {
  const response = await fetch(
    `${API_URL}/movie/popular`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        accept: "application/json",
      },
    }
  )

  if (!response.ok) {
    throw new Error("Failed to fetch movies")
  }

  const data = await response.json()
  return data.results
}


// Search movies
export const searchMovies = async (query) => {
  const response = await fetch(
    `${API_URL}/search/movie?query=${encodeURIComponent(query)}`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        accept: "application/json",
      },
    }
  )

  if (!response.ok) {
    throw new Error("Failed to search movies")
  }

  const data = await response.json()
  return data.results
}


// Movie details
export const getMovieDetails = async (id) => {
  const response = await fetch(
    `${API_URL}/movie/${id}`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        accept: "application/json",
      },
    }
  )

  if (!response.ok) {
    throw new Error("Failed to fetch movie details")
  }

  const data = await response.json()
  return data
}



// Get movie genres
export const getGenres = async () => {
  const response = await fetch(
    `${API_URL}/genre/movie/list`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        accept: "application/json",
      },
    }
  )

  if (!response.ok) {
    throw new Error("Failed to fetch genres")
  }

  const data = await response.json()
  return data.genres
}


// Get movies by genre
export const getMoviesByGenre = async (genreId) => {
  const response = await fetch(
    `${API_URL}/discover/movie?with_genres=${genreId}`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        accept: "application/json",
      },
    }
  )

  if (!response.ok) {
    throw new Error("Failed to fetch movies by genre")
  }

  const data = await response.json()
  return data.results
}
