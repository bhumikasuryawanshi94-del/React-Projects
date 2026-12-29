import React from 'react'

function Services() {

  const services = [
    {
      title: "Web Development",
      description: "We build modern and user-friendly websites for businesses.",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600"
    },
    {
      title: "Mobile App Development",
      description: "We develop mobile applications for different business needs.",
      image: "https://www.devstree.com/wp-content/uploads/Mobile-App-Development-Company-in-India.png"
    },
    {
      title: "UI/UX Design",
      description: "We create attractive and easy-to-use website designs.",
      image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=600"
    },
    {
      title: "Digital Marketing",
      description: "We help businesses reach more customers online.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600"
    },
    {
      title: "Cloud Solutions",
      description: "We provide secure and flexible cloud-based solutions.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600"
    },
    {
      title: "IT Consulting",
      description: "We provide technology guidance to improve business growth.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600"
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">

      <h1 className="text-4xl font-bold text-center text-blue-950 mb-4">
        Our Services
      </h1>

      <p className="text-gray-600 text-center mb-12">
        We provide innovative solutions to help your business grow.
      </p>

      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
          >

            <img
              src={service.image}
              alt={service.title}
              className="w-full h-48 object-fit-cover"
            />

            <div className="p-6">

              <h2 className="text-xl font-bold text-blue-950 mb-3">
                {service.title}
              </h2>

              <p className="text-gray-600 leading-6">
                {service.description}
              </p>

            </div>

          </div>
        ))}

      </div>

    </div>
  )
}

export default Services
