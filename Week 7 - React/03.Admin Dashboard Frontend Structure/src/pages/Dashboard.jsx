import React from 'react'

function Dashboard() {
  return (
    <div className="w-full p-4 sm:p-5 md:p-6">

      <h2 className="text-3xl font-bold text-gray-800 mb-2">
        Welcome to Dashboard
      </h2>

      <p className="text-gray-600 mb-6">
        Here is your dashboard overview.
      </p>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">Total Users</h3>
          <p className="text-3xl font-bold mt-3 text-blue-600">
            120
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">Total Products</h3>
          <p className="text-3xl font-bold mt-3 text-purple-600">
            85
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">Total Orders</h3>
          <p className="text-3xl font-bold mt-3 text-orange-600">
            250
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">Total Revenue</h3>
          <p className="text-3xl font-bold mt-3 text-green-600">
            ₹50,000
          </p>
        </div>

      </div>

      {/* Recent Activity */}
      <div className="bg-white p-6 rounded-lg shadow mt-8">

        <h2 className="text-xl font-bold mb-4">
          Recent Activities
        </h2>

        <ul className="space-y-3 text-gray-700">
          <li>New user Rahul registered.</li>
          <li>New product added successfully.</li>
          <li>Order #101 completed.</li>
          <li>Monthly report generated.</li>
        </ul>

      </div>

    </div>
  );
}

export default Dashboard;
