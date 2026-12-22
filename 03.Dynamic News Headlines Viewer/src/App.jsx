import { useState, useEffect } from 'react'
import NewsCard from './components/NewsCard'

function App() {

  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {

    const fetchNews = async () => {

      try {

        setLoading(true)
        setError("")

        const response = await fetch(
          `https://gnews.io/api/v4/top-headlines?country=in&lang=en&max=10&apikey=${import.meta.env.VITE_GNEWS_API_KEY}`
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(
            data.errors?.[0] || "Failed to fetch news"
          )
        }

        setNews(
          Array.isArray(data.articles) ? data.articles : []
        )

      } catch (err) {

        setError(err.message)

      } finally {

        setLoading(false)

      }

    }

    fetchNews()

  const timer = setInterval(() => {
    fetchNews()
  }, 10000)

  return () => clearInterval(timer)

}, [])

    
  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold text-center text-blue-700">
        Dynamic News Headlines
      </h1>

      <p className="text-center text-gray-600 mt-3 mb-8">
        Stay updated with the latest news!
      </p>

      {loading ? (

        <p className="text-center text-blue-600">
          Loading news...
        </p>

      ) : error ? (

        <p className="text-center text-red-500">
          {error}
        </p>

      ) : news.length === 0 ? (

        <p className="text-center text-gray-600">
          No news available.
        </p>

      ) : (

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {news.map((item, index) => (
            <NewsCard key={item.url || index} news={item} />
          ))}

        </div>

      )}

    </div>
  )
}

export default App
