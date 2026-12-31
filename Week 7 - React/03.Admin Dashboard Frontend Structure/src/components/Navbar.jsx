import React from 'react'

function Navbar({ onOpenSidebar, showSidebar }) {
  return (
    <nav className="w-full min-w-0 bg-white border-b border-gray-200 px-3 sm:px-6 py-4 flex justify-between items-center gap-2">

      <div className="flex items-center gap-4">

        {!showSidebar && (
          <button
            onClick={onOpenSidebar}
            className="text-2xl text-gray-700 hover:text-blue-600"
          >
            ☰
          </button>
        )}

        <h1 className="text-lg sm:text-xl font-bold text-gray-800 whitespace-nowrap">
          Dashboard
        </h1>

      </div>

      <div className="flex items-center gap-2 sm:gap-4 shrink-0">

        <input
          type="text"
          placeholder="Search..."
          className="hidden md:block w-40 lg:w-56 border border-gray-300 rounded-lg
           px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-400"
        />

        <span className="text-xl cursor-pointer">
          🔔
        </span>

        <div className="flex items-center gap-2">

          <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
            A
          </div>

          <span className="font-medium text-gray-700">
            Admin
          </span>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;
