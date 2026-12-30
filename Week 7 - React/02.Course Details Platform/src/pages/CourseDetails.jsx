import { useParams, useNavigate } from 'react-router-dom'
import courses from '../data/courses'

function CourseDetails() {

  const navigate = useNavigate()
  const { id } = useParams()

  const course = courses.find(
    (item) => item.id === Number(id)
  )

  if (!course) {
    return <h1 className="text-center text-2xl mt-10">
      Course Not Found
    </h1>
  }

  return (
    <div className="max-w-5xl mx-auto p-8">

      {/* Course Information */}

      <button
      onClick={() => navigate('/')}
      className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 mb-5"
      >
      ← Back to Courses
      </button>

      <img
        src={course.image}
        alt={course.title}
        className="w-full h-80 object-fit-cover rounded-lg"
      />

      <h1 className="text-3xl font-bold mt-6">
        {course.title}
      </h1>

      <p className="text-gray-600 mt-3">
        Duration: {course.duration}
      </p>

      <p className="text-gray-700 mt-4">
        {course.description}
      </p>

      <h2 className="text-2xl font-bold text-blue-600 mt-5">
        Price: ₹{course.price}
      </h2>


      {/* Instructor Details */}

      <div className="mt-10 bg-gray-100 p-6 rounded-lg">

        <h2 className="text-2xl font-bold mb-5">
          Instructor Details
        </h2>

        <div className="flex items-center gap-6">

          <img
            src={course.instructorImage}
            alt={course.instructor}
            className="w-28 h-28 rounded-full object-cover"
          />

          <div>

            <h3 className="text-xl font-bold">
              {course.instructor}
            </h3>

            <p className="text-gray-600 mt-2">
              Experience: {course.experience}
            </p>

            <p className="text-gray-600 mt-2">
              Specialization: {course.specialization}
            </p>

          </div>

        </div>

      </div>

    </div>
  )
}

export default CourseDetails