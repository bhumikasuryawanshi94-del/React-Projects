import React from 'react'

function About() {
  return (
    <div className="max-w-4xl mx-auto p-8">

      <h1 className="text-3xl font-bold text-center mb-6">
        About Movie Explorer
      </h1>

      <p className="text-gray-600 text-center mb-8 leading-7">
        Movie Explorer is a movie discovery application where users
        can explore popular movies, search for their favourite movies
        and view detailed information about each movie.
      </p>

      <h2 className="text-2xl font-bold mb-4">
        Features
      </h2>

      <ul className="list-disc pl-6 text-gray-600 space-y-2">
        <li>Browse popular movies.</li>
        <li>Search movies by title.</li>
        <li>View movie posters and ratings.</li>
        <li>Explore detailed movie information.</li>
        <li>Navigate between different pages.</li>
      </ul>

      <h2 className="text-2xl font-bold mt-8 mb-4">
        Technologies Used
      </h2>

      <ul className="list-disc pl-6 text-gray-600 space-y-2">
        <li>React.js</li>
        <li>React Router</li>
        <li>Tailwind CSS</li>
        <li>TMDB API</li>
        <li>JavaScript</li>
      </ul>

    </div>
  )
}

export default About
