import React from 'react'

function Products() {
  return (
    <div className="w-full p-4 sm:p-5 md:p-6">

      <h2 className="text-3xl font-bold text-gray-800 mb-2">
        Products Management
      </h2>

      <p className="text-gray-600 mb-6">
        Manage and monitor all available products.
      </p>

      {/* Product Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">Total Products</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">85</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">Available Products</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">70</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">Out of Stock</h3>
          <p className="text-3xl font-bold text-red-600 mt-2">15</p>
        </div>

      </div>

      {/* Products Table */}
      <div className="bg-white p-5 rounded-lg shadow mt-8 overflow-x-auto">

        <div className="flex justify-between items-center mb-5">

          <h3 className="text-xl font-bold">
            Product List
          </h3>

          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            + Add Product
          </button>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead>
              <tr className="bg-gray-100">
                <th className="p-3">ID</th>
                <th className="p-3">Product Name</th>
                <th className="p-3">Category</th>
                <th className="p-3">Price</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody>

              <tr className="border-b">
                <td className="p-3">1</td>
                <td className="p-3">Laptop</td>
                <td className="p-3">Electronics</td>
                <td className="p-3">₹45,000</td>
                <td className="p-3 text-green-600">Available</td>
              </tr>

              <tr className="border-b">
                <td className="p-3">2</td>
                <td className="p-3">Mobile Phone</td>
                <td className="p-3">Electronics</td>
                <td className="p-3">₹20,000</td>
                <td className="p-3 text-green-600">Available</td>
              </tr>

              <tr className="border-b">
                <td className="p-3">3</td>
                <td className="p-3">Headphones</td>
                <td className="p-3">Accessories</td>
                <td className="p-3">₹2,000</td>
                <td className="p-3 text-red-600">Out of Stock</td>
              </tr>

              <tr>
                <td className="p-3">4</td>
                <td className="p-3">Smart Watch</td>
                <td className="p-3">Accessories</td>
                <td className="p-3">₹3,500</td>
                <td className="p-3 text-green-600">Available</td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Products;
