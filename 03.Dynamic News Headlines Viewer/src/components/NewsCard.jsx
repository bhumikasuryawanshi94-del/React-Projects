import React from 'react'


function NewsCard({ news }) {
  return (
    <div className="bg-white p-5 rounded-lg shadow-md">

      <h2 className="text-xl font-bold text-gray-800">
        {news.title}
      </h2>

      <p className="text-gray-600 mt-2">
        {news.description}
      </p>

      <a
        href={news.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-4 text-blue-600 font-semibold hover:underline"
      >
        Read More
      </a>

    </div>
  )
}

export default NewsCard
