import React from 'react'

function Team() {

  const members = [
    {
      name: "Rahul Sharma",
      role: "CEO & Founder",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      description: "Leads the company and manages business growth."
    },
    {
      name: "Priya Patel",
      role: "UI/UX Designer",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      description: "Creates attractive and user-friendly designs."
    },
    {
      name: "Amit Kumar",
      role: "Web Developer",
      image: "https://randomuser.me/api/portraits/men/75.jpg",
      description: "Develops modern and responsive websites."
    },
    {
      name: "Sneha Joshi",
      role: "Project Manager",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
      description: "Manages projects and coordinates team activities."
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">

      <h1 className="text-4xl font-bold text-center text-blue-950 mb-4">
        Meet Our Team
      </h1>

      <p className="text-gray-600 text-center mb-12">
        Meet the talented people behind our success.
      </p>

      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {members.map((member, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl transition"
          >

            <img
              src={member.image}
              alt={member.name}
              className="w-32 h-32 rounded-full object-cover mx-auto mb-5"
            />

            <h2 className="text-xl font-bold text-blue-950">
              {member.name}
            </h2>

            <p className="text-blue-700 font-medium mt-2">
              {member.role}
            </p>

            <p className="text-gray-600 text-sm mt-3">
              {member.description}
            </p>

          </div>
        ))}

      </div>

    </div>
  )
}

export default Team
