import React from 'react'


function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-10">

      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

        {/* Website Name */}
        <div>
          <h2 className="text-2xl font-bold text-blue-400">
            Student Portal
          </h2>

          <p className="mt-3 text-gray-400">
            Learn new skills, explore courses
            and build your bright future.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-bold mb-3">
            Quick Links
          </h2>

          <ul className="space-y-2 text-gray-400">
            <li>Home</li>
            <li>About</li>
            <li>Courses</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Contact Details */}
        <div>
          <h2 className="text-xl font-bold mb-3">
            Contact Us
          </h2>

          <p className="text-gray-400">
            Email: studentportal@gmail.com
          </p>

          <p className="text-gray-400 mt-2">
            Phone: +91 9876543210
          </p>
        </div>

      </div>

      <div className="border-t border-gray-700 text-center py-4 text-gray-400">
        © 2026 Student Portal. All Rights Reserved.
      </div>

    </footer>
  )
}

export default Footer
