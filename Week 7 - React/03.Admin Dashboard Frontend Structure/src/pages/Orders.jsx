import React from 'react'

function Orders() {
  const orders = [
    { id: 101, customer: "Rahul", date: "30 Dec 2026", amount: "₹2,500", status: "Completed" },
    { id: 102, customer: "Priya", date: "30 Dec 2026", amount: "₹1,800", status: "Pending" },
    { id: 103, customer: "Amit", date: "29 Dec 2026", amount: "₹3,200", status: "Completed" },
    { id: 104, customer: "Sneha", date: "28 Dec 2026", amount: "₹1,500", status: "Cancelled" },
  ];

  return (
    <div className="w-full p-4 sm:p-5 md:p-6">
        
      <h1 className="text-3xl font-bold text-gray-800">
        Orders Management
      </h1>
      <p className="text-gray-500 mt-2">
        View and manage customer orders.
      </p>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mt-6">
        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-gray-500">Total Orders</h2>
          <p className="text-2xl font-bold mt-2">250</p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-gray-500">Completed</h2>
          <p className="text-2xl font-bold text-green-600 mt-2">180</p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-gray-500">Pending</h2>
          <p className="text-2xl font-bold text-yellow-600 mt-2">50</p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-gray-500">Cancelled</h2>
          <p className="text-2xl font-bold text-red-600 mt-2">20</p>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white p-5 rounded-lg shadow mt-8 overflow-x-auto">
        <h2 className="text-xl font-bold mb-4">Recent Orders</h2>

        <table className="w-full text-left">
          <thead>
            <tr className="border-b text-gray-600">
              <th className="p-3">Order ID</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Date</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b">
                <td className="p-3">#{order.id}</td>
                <td className="p-3">{order.customer}</td>
                <td className="p-3">{order.date}</td>
                <td className="p-3">{order.amount}</td>
                <td className="p-3">
                  <span className="px-3 py-1 rounded-full bg-gray-100">
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Orders;
