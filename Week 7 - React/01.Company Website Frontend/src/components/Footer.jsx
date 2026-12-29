import React from 'react'

function Footer() {
  return (
    <footer className="bg-blue-950 text-white py-8 px-6 mt-10">

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-6">

        <div>
          <h2 className="text-2xl font-bold mb-2">
            TechNova
          </h2>

          <p className="text-gray-300">
            Building smart solutions for a better future.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2">
            Quick Links
          </h3>

          <p className="text-gray-300">Home</p>
          <p className="text-gray-300">Services</p>
          <p className="text-gray-300">Team</p>
          <p className="text-gray-300">Careers</p>
          <p className="text-gray-300">Contact</p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2">
            Contact Us
          </h3>

          <p className="text-gray-300">technova@gmail.com</p>
          <p className="text-gray-300">+91 9876543210</p>
        </div>

      </div>

      <div className="text-center border-t border-gray-600 mt-8 pt-5 text-gray-400">
        © 2026 TechNova. All Rights Reserved.
      </div>

    </footer>
  )
}

export default Footer
