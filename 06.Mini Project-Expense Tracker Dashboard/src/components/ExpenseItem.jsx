import React from 'react'
function ExpenseItem({ expense, removeExpense }) {

  return (
    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 border-b py-4">

      <div>
        <h3 className="font-semibold text-gray-800">
          {expense.title}
        </h3>

        <p className="text-sm text-gray-500">
          {expense.category}
        </p>
      </div>

      <div className="flex items-center gap-4">

        <p className="font-bold text-blue-600">
          ₹{expense.amount.toFixed(2)}
        </p>

        <button
          onClick={() => removeExpense(expense.id)}
          className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
        >
          Remove
        </button>

      </div>

    </div>
  )
}

export default ExpenseItem