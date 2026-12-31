import React from 'react'

function Users() {
  return (
    <div className="w-full p-4 sm:p-5 md:p-6">

      <h2 className="text-3xl font-bold text-gray-800 mb-2">
        Users Management
      </h2>

      <p className="text-gray-600 mb-6">
        Manage all registered users from here.
      </p>

      {/* Users Information */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">Total Users</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">
            120
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">Active Users</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">
            100
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">Inactive Users</h3>
          <p className="text-3xl font-bold text-red-600 mt-2">
            20
          </p>
        </div>

      </div>

      {/* Users Table */}
      <div className="bg-white p-5 rounded-lg shadow mt-8 overflow-x-auto">

        <h3 className="text-xl font-bold mb-4">
          Registered Users
        </h3>

        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead>
              <tr className="bg-gray-100">
                <th className="p-3">ID</th>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody>

              <tr className="border-b">
                <td className="p-3">1</td>
                <td className="p-3">Rahul</td>
                <td className="p-3">rahul@gmail.com</td>
                <td className="p-3 text-green-600">Active</td>
              </tr>

              <tr className="border-b">
                <td className="p-3">2</td>
                <td className="p-3">Priya</td>
                <td className="p-3">priya@gmail.com</td>
                <td className="p-3 text-green-600">Active</td>
              </tr>

              <tr className="border-b">
                <td className="p-3">3</td>
                <td className="p-3">Amit</td>
                <td className="p-3">amit@gmail.com</td>
                <td className="p-3 text-red-600">Inactive</td>
              </tr>

              <tr>
                <td className="p-3">4</td>
                <td className="p-3">Sneha</td>
                <td className="p-3">sneha@gmail.com</td>
                <td className="p-3 text-green-600">Active</td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Users;
