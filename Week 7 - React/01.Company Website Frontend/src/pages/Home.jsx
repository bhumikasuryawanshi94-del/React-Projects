import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div>

      {/* Hero Section */}
      <section className="bg-blue-50 py-20 px-6 text-center">

        <h1 className="text-4xl md:text-5xl font-bold text-blue-950 mb-5">
          Welcome to TechNova
        </h1>

        <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-8">
          We create innovative technology solutions to help
          businesses grow and succeed in the digital world.
        </p>

        <Link
          to="/services"
          className="bg-blue-900 text-white px-7 py-3 rounded-lg hover:bg-blue-700"
        >
          Explore Our Services
        </Link>

      </section>

      {/* About Section */}
      <section className="max-w-6xl mx-auto py-16 px-6 grid md:grid-cols-2 gap-10 items-center">

        <div>
          <h2 className="text-3xl font-bold text-blue-950 mb-4">
            Who We Are
          </h2>

          <p className="text-gray-600 leading-7">
            TechNova is a modern technology company focused on
            providing creative and reliable digital solutions.
            Our team works together to build websites,
            applications and software that make work easier.
          </p>
        </div>

        <img
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800"
          alt="Modern company office"
          className="w-full h-72 object-cover rounded-xl shadow-lg"
        />

      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-16 px-6">

        <h2 className="text-3xl font-bold text-center text-blue-950 mb-10">
          Why Choose Us?
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

          <div className="bg-white p-7 rounded-xl shadow text-center">
            <h3 className="text-xl font-bold mb-3">Innovation</h3>
            <p className="text-gray-600">
              We bring creative ideas and modern technology together.
            </p>
          </div>

          <div className="bg-white p-7 rounded-xl shadow text-center">
            <h3 className="text-xl font-bold mb-3">Quality</h3>
            <p className="text-gray-600">
              We focus on delivering reliable and quality solutions.
            </p>
          </div>

          <div className="bg-white p-7 rounded-xl shadow text-center">
            <h3 className="text-xl font-bold mb-3">Teamwork</h3>
            <p className="text-gray-600">
              Our team works together to achieve great results.
            </p>
          </div>

        </div>

      </section>

    </div>
  )
}

export default Home
