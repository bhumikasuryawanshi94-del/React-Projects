import React from 'react'
import { NavLink } from "react-router-dom";

function Sidebar({ onClose }) {
  return (
    <div className="w-64 max-w-[85vw] h-screen overflow-y-auto bg-gray-900 text-white p-5 fixed top-0 left-0 md:static 
    md:min-h-screen md:h-auto md:max-w-none z-50">

      {/* Sidebar Header */}
      <div className="flex justify-between items-center mb-8">

        <h1 className="text-2xl font-bold">
          Admin Panel
        </h1>

        <button
          onClick={onClose}
          className="text-white text-2xl hover:text-red-400"
        >
          ×
        </button>

      </div>

      {/* Sidebar Menu */}
      
<ul className="space-y-4 mt-8">

  <li>
    <NavLink to="/" className="block p-3 rounded hover:bg-gray-700">
      Dashboard
    </NavLink>
  </li>

  <li>
    <NavLink to="/users" className="block p-3 rounded hover:bg-gray-700">
      Users
    </NavLink>
  </li>

  <li>
    <NavLink to="/products" className="block p-3 rounded hover:bg-gray-700">
      Products
    </NavLink>
  </li>

  <li>
    <NavLink to="/orders" className="block p-3 rounded hover:bg-gray-700">
      Orders
    </NavLink>
  </li>

  <li>
    <NavLink to="/reports" className="block p-3 rounded hover:bg-gray-700">
      Reports
    </NavLink>
  </li>

</ul>


    </div>
  );
}

export default Sidebar;
