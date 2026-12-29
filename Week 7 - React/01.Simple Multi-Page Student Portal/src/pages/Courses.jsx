import React from 'react'


function Courses() {

  const courses = [
    {
      id: 1,
      name: "Web Development",
      description: "Learn HTML, CSS, JavaScript and React to build websites.",
      level: "Beginner",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600"
    },
    {
      id: 2,
      name: "Python Programming",
      description: "Learn Python programming and improve your coding skills.",
      level: "Beginner",
      image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=600"
    },
    {
      id: 3,
      name: "UI/UX Design",
      description: "Learn to create attractive and user-friendly designs.",
      level: "Intermediate",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600"
    },
    {
      id: 4,
      name: "Database Management",
      description: "Understand databases, SQL and data management.",
      level: "Intermediate",
      image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=600"
    },
    {
      id: 5,
      name: "Web Development",
      description: "Learn HTML, CSS, JavaScript and React to build websites.",
      level: "Beginner",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600"
    },
    {
      id: 6,
      name: "Web Development",
      description: "Learn HTML, CSS, JavaScript and React to build websites.",
      level: "Beginner",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600"
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">

      <h1 className="text-4xl font-bold text-blue-700 text-center">
        Our Courses
      </h1>

      <p className="text-gray-600 text-center mt-4">
        Explore our courses and learn new skills.
      </p>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">

        {courses.map((course) => (

          <div
            key={course.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
          >

            <img
              src={course.image}
              alt={course.name}
              className="w-full h-48 object-cover"
            />

            <div className="p-5">

              <h2 className="text-xl font-bold text-gray-800">
                {course.name}
              </h2>

              <p className="text-gray-600 mt-3">
                {course.description}
              </p>

              <p className="text-blue-600 font-semibold mt-4">
                Level: {course.level}
              </p>

              <button className="mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
                Learn More
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  )
}

export default Courses
