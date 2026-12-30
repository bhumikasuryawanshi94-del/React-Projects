import React from 'react'
import courses from '../data/courses'
import CourseCard from '../components/CourseCard'

function Home() {
  return (
    <div className="bg-gray-100 min-h-screen">

      <div className="text-center py-10">

        <h1 className="text-4xl font-bold text-gray-800">
          Explore Our Courses
        </h1>

        <p className="text-gray-600 mt-3">
          Learn new skills and build your future with us.
        </p>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-10 pb-10">

        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}

      </div>

    </div>
  )
}

export default Home