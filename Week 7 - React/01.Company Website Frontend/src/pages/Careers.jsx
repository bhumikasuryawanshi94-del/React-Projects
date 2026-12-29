import React from 'react'

function Careers() {

  const jobs = [
    {
      title: "Frontend Developer",
      department: "Development",
      type: "Full Time",
      description: "Work with React and Tailwind CSS to build modern websites."
    },
    {
      title: "Backend Developer",
      department: "Development",
      type: "Full Time",
      description: "Develop and maintain server-side applications and APIs."
    },
    {
      title: "UI/UX Designer",
      department: "Design",
      type: "Part Time",
      description: "Design attractive and user-friendly website interfaces."
    },
    {
      title: "Digital Marketing Executive",
      department: "Marketing",
      type: "Full Time",
      description: "Manage online campaigns and improve brand visibility."
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">

      <h1 className="text-4xl font-bold text-center text-blue-950 mb-4">
        Build Your Career With Us
      </h1>

      <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
        Join our talented team and explore exciting opportunities
        to learn, grow and build your future.
      </p>

      <div className="max-w-4xl mx-auto space-y-6">

        {jobs.map((job, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition"
          >

            <div className="flex flex-col sm:flex-row justify-between gap-4">

              <div>
                <h2 className="text-xl font-bold text-blue-950">
                  {job.title}
                </h2>

                <p className="text-gray-500 mt-2">
                  {job.department} • {job.type}
                </p>

                <p className="text-gray-600 mt-3">
                  {job.description}
                </p>
              </div>

              <div className="flex items-center">

                <button className="bg-blue-900 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
                  Apply Now
                </button>

              </div>

            </div>

          </div>
        ))}

      </div>

      <div className="text-center mt-14">
        <h2 className="text-2xl font-bold text-blue-950 mb-3">
          Don't See Your Role?
        </h2>

        <p className="text-gray-600">
          We are always looking for talented people to join our team.
        </p>
      </div>

    </div>
  )
}

export default Careers
