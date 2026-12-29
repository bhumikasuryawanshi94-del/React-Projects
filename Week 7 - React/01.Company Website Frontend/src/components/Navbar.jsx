import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="bg-blue-900 text-white px-6 py-4">

      <div className="flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl font-bold">
          TechNova
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 items-center">

          <Link to="/" className="hover:text-yellow-300">Home</Link>
          <Link to="/services" className="hover:text-yellow-300">Services</Link>
          <Link to="/team" className="hover:text-yellow-300">Team</Link>
          <Link to="/careers" className="hover:text-yellow-300">Careers</Link>
          <Link to="/contact" className="hover:text-yellow-300">Contact</Link>

        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-4 mt-5 pb-2">

          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/services" onClick={() => setMenuOpen(false)}>Services</Link>
          <Link to="/team" onClick={() => setMenuOpen(false)}>Team</Link>
          <Link to="/careers" onClick={() => setMenuOpen(false)}>Careers</Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>

        </div>
      )}

    </nav>
  )
}

export default Navbar
