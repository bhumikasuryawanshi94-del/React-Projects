import React from 'react'


function About() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* About Section */}
      <section className="max-w-6xl mx-auto px-6 py-12">

        <h1 className="text-4xl font-bold text-blue-700 text-center">
          About Our Student Portal
        </h1>

        <div className="flex flex-col md:flex-row items-center gap-10 mt-10">

          <div className="flex-1">
            <img
              src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=900"
              alt="Students in classroom"
              className="w-full h-72 object-cover rounded-xl shadow-lg"
            />
          </div>

          <div className="flex-1">
            <h2 className="text-2xl font-bold">
              Who We Are
            </h2>

            <p className="text-gray-600 mt-4 leading-7">
              Our Student Portal is an educational platform
              designed to help students access useful
              learning resources and explore different
              courses in one place.
            </p>

            <p className="text-gray-600 mt-4 leading-7">
              We aim to make learning simple, accessible
              and interesting for every student.
              Our goal is to support students in developing
              their knowledge and skills.
            </p>
          </div>

        </div>
      </section>

      {/* Mission and Vision */}
      <section className="max-w-6xl mx-auto px-6 py-10">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="bg-white p-8 rounded-xl shadow">
            <h2 className="text-2xl font-bold text-blue-600">
              Our Mission
            </h2>

            <p className="text-gray-600 mt-4">
              To provide students with quality learning
              resources and help them achieve their
              educational goals.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow">
            <h2 className="text-2xl font-bold text-blue-600">
              Our Vision
            </h2>

            <p className="text-gray-600 mt-4">
              To create a better learning environment
              where every student can grow and succeed.
            </p>
          </div>

        </div>
      </section>

    </div>
  )
}

export default About
