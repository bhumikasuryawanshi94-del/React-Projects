import React, { useState } from 'react'
import students from './data/students'

function App() {

  const [search, setSearch] = useState('')
  const [department, setDepartment] = useState('All')


  const filteredStudents = students.filter((student) => {

    const matchesSearch = student.name
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesDepartment =
      department === 'All' || student.department === department

    return matchesSearch && matchesDepartment
  })

  const clearFilters = () => {
    setSearch('')
    setDepartment('All')
  }

  const getInitials = (name) => {
    return name
      .split(' ')
      .map((word) => word[0])
      .join('')
  }

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}
      <header className="bg-white border-b px-6 py-5">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold text-indigo-700">
            Student Search Dashboard
          </h1>

          <p className="text-gray-500 text-sm mt-1">
            Search and explore student information
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto p-6">

    
        <div className="bg-white p-5 rounded-xl shadow-sm border mb-6">
          <p className="text-gray-500 text-sm">
            Total Students
          </p>

          <h2 className="text-3xl font-bold text-indigo-600 mt-2">
            {filteredStudents.length}
          </h2>
        </div>

    
        <div className="bg-white p-5 rounded-xl shadow-sm border mb-6">

          <h2 className="text-lg font-bold mb-4">
            Search & Filter
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* Search Input */}
            <input
              type="text"
              placeholder="Search student by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400"
            />

            {/* Department Filter */}
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full border rounded-lg px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-indigo-400"
            >
              <option value="All">All Departments</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Mechanical">Mechanical</option>
              <option value="Civil">Civil</option>
            </select>

          </div>

          {/* Clear Filters */}
          <button
            onClick={clearFilters}
            className="mt-4 bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Clear Filters
          </button>

        </div>

        {/* Student Directory */}
        <div className="mb-4">
          <h2 className="text-xl font-bold text-gray-800">
            Student Directory
          </h2>

          <p className="text-gray-500 text-sm mt-1">
            Showing {filteredStudents.length} students
          </p>
        </div>

        {/* Student Cards */}
        {filteredStudents.length > 0 ? (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

            {filteredStudents.map((student) => (

              <div
                key={student.id}
                className="bg-white p-5 rounded-xl border shadow-sm hover:shadow-md transition"
              >

                {/* Student Name and Initials */}
                <div className="flex items-center gap-4 mb-4">

                  <div className="w-12 h-12 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
                    {getInitials(student.name)}
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-800">
                      {student.name}
                    </h3>

                    <p className="text-sm text-gray-400">
                      Student ID: {student.id}
                    </p>
                  </div>

                </div>

                {/* Student Details */}
                <div className="border-t pt-3 space-y-2">

                  <p className="text-sm text-gray-600">
                    <span className="font-semibold">Department:</span>
                    {' '}{student.department}
                  </p>

                  <p className="text-sm text-gray-600 break-all">
                    <span className="font-semibold">Email:</span>
                    {' '}{student.email}
                  </p>

                </div>

              </div>

            ))}

          </div>

        ) : (

          // No Results
          <div className="bg-white rounded-xl p-8 text-center border">

            <h3 className="text-lg font-bold text-gray-800">
              No Students Found!
            </h3>

            <p className="text-gray-500 text-sm mt-2">
              Try another name or department.
            </p>

            <button
              onClick={clearFilters}
              className="mt-4 bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700"
            >
              Reset Filters
            </button>

          </div>

        )}

      </main>

      {/* Footer */}
      <footer className="text-center p-5 text-sm text-gray-500">
        Student Search Dashboard © 2027
      </footer>

    </div>
  )
}

export default App
