import React from 'react'


function Contact() {
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">

      <h1 className="text-4xl font-bold text-blue-700 text-center">
        Contact Us
      </h1>

      <p className="text-gray-600 text-center mt-4">
        Have any questions? Feel free to contact us.
      </p>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 mt-10">

        {/* Contact Information */}
        <div className="bg-blue-600 text-white p-8 rounded-xl">

          <h2 className="text-2xl font-bold">
            Get in Touch
          </h2>

          <p className="mt-5">
            We are always ready to help students.
            Contact us for any questions or information.
          </p>

          <div className="mt-8 space-y-5">
            <p>📧 Email: studentportal@gmail.com</p>
            <p>📞 Phone: +91 9876543210</p>
            <p>📍 Address: Pune, Maharashtra</p>
          </div>

        </div>

        {/* Contact Form */}
        <form className="bg-white p-8 rounded-xl shadow-md">

          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Send Us a Message
          </h2>

          <label className="block mb-2 font-medium">
            Your Name
          </label>

          <input
            type="text"
            placeholder="Enter your name"
            className="w-full border p-3 rounded-lg mb-4 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <label className="block mb-2 font-medium">
            Your Email
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            className="w-full border p-3 rounded-lg mb-4 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <label className="block mb-2 font-medium">
            Your Message
          </label>

          <textarea
            rows="4"
            placeholder="Write your message..."
            className="w-full border p-3 rounded-lg mb-4 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >
            Send Message
          </button>

        </form>

      </div>

    </div>
  )
}

export default Contact
