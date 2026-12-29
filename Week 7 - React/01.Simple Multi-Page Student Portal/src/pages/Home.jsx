import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center gap-10">

        <div className="flex-1">
          <h1 className="text-4xl font-bold text-blue-700">
            Welcome to Student Portal
          </h1>

          <p className="mt-5 text-gray-600 text-lg">
            Your journey towards knowledge and success
            starts here. Explore courses, improve your
            skills and build a bright future.
          </p>

          <Link
            to="/courses"
            className="mt-6 inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
            Explore Courses
            </Link>
        </div>

        <div className="flex-1">
          <img
            src="https://s39613.pcdn.co/wp-content/uploads/2025/04/iStock-1998218882-scaled.jpg"
            alt="Students learning"
            className="w-full h-72 object-cover rounded-xl shadow-lg"
          />
        </div>

      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-6 py-10">

        <h2 className="text-3xl font-bold text-center mb-8">
          Why Choose Us?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-xl shadow text-center">
            <h3 className="text-xl font-bold text-blue-600">
              Quality Education
            </h3>
            <p className="mt-3 text-gray-600">
              Learn new things with quality educational resources.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow text-center">
            <h3 className="text-xl font-bold text-blue-600">
              Expert Guidance
            </h3>
            <p className="mt-3 text-gray-600">
              Get guidance to improve your knowledge and skills.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow text-center">
            <h3 className="text-xl font-bold text-blue-600">
              Skill Development
            </h3>
            <p className="mt-3 text-gray-600">
              Develop useful skills for your future career.
            </p>
          </div>

        </div>
      </section>

    </div>
  )
}

export default Home



