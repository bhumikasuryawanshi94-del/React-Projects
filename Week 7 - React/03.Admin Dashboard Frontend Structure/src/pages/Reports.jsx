import React from 'react'


function Reports() {
  const reports = [
    { month: "January", sales: 40, revenue: "₹20,000" },
    { month: "February", sales: 50, revenue: "₹25,000" },
    { month: "March", sales: 60, revenue: "₹30,000" },
    { month: "April", sales: 45, revenue: "₹22,500" },
  ];

  return (
    <div className="w-full p-4 sm:p-5 md:p-6">
        
      <h1 className="text-3xl font-bold text-gray-800">
        Reports
      </h1>

      <p className="text-gray-500 mt-2">
        View your sales and business reports.
      </p>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-gray-500">Total Sales</h2>
          <p className="text-2xl font-bold mt-2">195</p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-gray-500">Total Revenue</h2>
          <p className="text-2xl font-bold mt-2">₹97,500</p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-gray-500">Total Orders</h2>
          <p className="text-2xl font-bold mt-2">195</p>
        </div>
      </div>

      {/* Sales Report Table */}
      <div className="bg-white p-5 rounded-lg shadow mt-8 overflow-x-auto">
        <h2 className="text-xl font-bold mb-4">
          Monthly Sales Report
        </h2>

        <table className="w-full text-left">
          <thead>
            <tr className="border-b text-gray-600">
              <th className="p-3">Month</th>
              <th className="p-3">Sales</th>
              <th className="p-3">Revenue</th>
            </tr>
          </thead>

          <tbody>
            {reports.map((report) => (
              <tr key={report.month} className="border-b">
                <td className="p-3">{report.month}</td>
                <td className="p-3">{report.sales}</td>
                <td className="p-3">{report.revenue}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Reports;
