import React from 'react'
import { useNavigate } from 'react-router-dom'

function CourseCard({ course }) {

  const navigate = useNavigate()

  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden">

      <img
        src={course.image}
        alt={course.title}
        className="w-full h-48 object-fit-cover"
      />

      <div className="p-5">

        <h2 className="text-xl font-bold mb-2">
          {course.title}
        </h2>

        <p className="text-gray-600 mb-2">
          Instructor: {course.instructor}
        </p>

        <p className="text-gray-600 mb-2">
          Duration: {course.duration}
        </p>

        <p className="text-blue-600 font-bold text-lg">
          ₹{course.price}
        </p>

        <button onClick={() => navigate(`/course/${course.id}`)}
        className="bg-blue-600 text-white px-5 py-2 rounded-lg mt-4 hover:bg-blue-700">
          View Details
        </button>

      </div>
    </div>
  )
}

export default CourseCard