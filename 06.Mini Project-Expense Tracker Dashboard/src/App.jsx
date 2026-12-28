import { useState, useEffect } from 'react'
import ExpenseForm from './components/ExpenseForm'
import ExpenseItem from './components/ExpenseItem'

function App() {
  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem('expenses')

    return savedExpenses ? JSON.parse(savedExpenses) : []
  })

  useEffect(() => {
  localStorage.setItem('expenses', JSON.stringify(expenses))
  }, [expenses])


  const [selectedCategory, setSelectedCategory] = useState('All')

  const addExpense = (expense) => {
    setExpenses([...expenses, expense])
  }

  const removeExpense = (id) => {
    setExpenses(
      expenses.filter((expense) => expense.id !== id)
    )
  }

  const filteredExpenses = selectedCategory === 'All' ? expenses : expenses.filter (
    (expense) => expense.category === selectedCategory
  )

  const totalExpenses = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  )

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 md:p-8">
    
      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Expense Tracker
        </h1>

        <p className="text-gray-500 mb-8">
          Manage your daily expenses easily.
        </p>

        {/* Total Expense */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-6">

          <h2 className="text-gray-500 text-sm font-medium">
            Total Expenses
          </h2>

          <p className="text-3xl sm:text-4xl font-bold text-blue-600 mt-2">
            ₹{totalExpenses.toFixed(2)}
          </p>

        </div>


        {/* Add Expense Section */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-6">

          <h2 className="text-xl font-semibold text-gray-800 mb-5">
            Add New Expense
          </h2>

          <ExpenseForm addExpense={addExpense} />

        </div>


        {/* Expense List Section */}
        <div className="bg-white p-6 rounded-xl shadow-md">

          <h2 className="text-xl font-semibold text-gray-800 mb-5">
            Recent Expenses
          </h2>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border rounded-lg p-2 mb-4 w-full"
          >
            <option value="All">All Categories</option>
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Shopping">Shopping</option>
            <option value="Bills">Bills</option>
            <option value="Other">Other</option>
          </select>


          {filteredExpenses.length === 0 ? (
            <p className="text-gray-400">
              No expenses found.
            </p>
          ) : (
        filteredExpenses.map((expense) => (
          <ExpenseItem
            key={expense.id}
            expense={expense}
            removeExpense={removeExpense}
          />
        ))
      )}
        </div>

      </div>

    </div>
  )
}

export default App