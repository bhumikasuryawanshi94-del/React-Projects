import React, { useState } from 'react'

function Contact() {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    alert('Thank you! Your message has been submitted.')

    setFormData({
      name: '',
      email: '',
      message: ''
    })
  }

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">

      <h1 className="text-4xl font-bold text-center text-blue-950 mb-4">
        Contact Us
      </h1>

      <p className="text-gray-600 text-center mb-12">
        Have questions? We would love to hear from you.
      </p>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">

        {/* Contact Form */}
        <div className="bg-white p-8 rounded-xl shadow-md">

          <h2 className="text-2xl font-bold text-blue-950 mb-6">
            Send Us a Message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <textarea
              name="message"
              placeholder="Write your message..."
              value={formData.message}
              onChange={handleChange}
              required
              rows="5"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              type="submit"
              className="w-full bg-blue-900 text-white py-3 rounded-lg hover:bg-blue-700"
            >
              Submit Message
            </button>

          </form>

        </div>

        {/* Contact Information */}
        <div className="bg-blue-950 text-white p-8 rounded-xl shadow-md">

          <h2 className="text-2xl font-bold mb-6">
            Get In Touch
          </h2>

          <div className="space-y-6">

            <div>
              <h3 className="font-semibold text-lg">Email</h3>
              <p className="text-blue-200">
                technova@gmail.com
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg">Phone</h3>
              <p className="text-blue-200">
                +91 9876543210
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg">Address</h3>
              <p className="text-blue-200">
                Pune, Maharashtra, India
              </p>
            </div>

          </div>

          <img
            src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600"
            alt="Company office"
            className="w-full h-48 object-cover rounded-lg mt-8"
          />

        </div>

      </div>

    </div>
  )
}

export default Contact
