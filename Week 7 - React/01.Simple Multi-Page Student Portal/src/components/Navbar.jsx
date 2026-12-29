import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4">

      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">

        <h1 className="text-2xl font-bold">
          Student Portal
        </h1>

        <div className="flex flex-wrap justify-center gap-5">

          <NavLink
                to="/"
                className={({ isActive }) =>
                    isActive ? "font-bold border-b-2 border-white" : "hover:text-blue-200"
                }
                >
                Home
                </NavLink>

                <NavLink
                to="/about"
                className={({ isActive }) =>
                    isActive ? "font-bold border-b-2 border-white" : "hover:text-blue-200"
                }
                >
                About
                </NavLink>

                <NavLink
                to="/courses"
                className={({ isActive }) =>
                    isActive ? "font-bold border-b-2 border-white" : "hover:text-blue-200"
                }
                >
                Courses
                </NavLink>

                <NavLink
                to="/contact"
                className={({ isActive }) =>
                    isActive ? "font-bold border-b-2 border-white" : "hover:text-blue-200"
                }
                >
                Contact
                </NavLink>
        </div>
      </div>

    </nav>
  )
}

export default Navbar