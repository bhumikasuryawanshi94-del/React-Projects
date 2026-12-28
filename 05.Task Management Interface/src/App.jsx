import { useState } from 'react'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import './App.css'

function App() {
  
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all')

  const addTask = (text) => {

  const newTask = {
    id: Date.now(),
    text: text,
    completed: false
  }

  setTasks([...tasks, newTask])
  }

  const toggleTask = (id) => {

  setTasks(
    tasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    )
  )

}

  const filteredTasks = tasks.filter((task) => {

    if (filter === 'pending') {
      return !task.completed
    }

    if (filter === 'completed') {
    return task.completed
    }

    return true
  })


  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-5">

      <div className="bg-white w-full max-w-xl p-8 rounded-xl shadow-lg">

        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Task Management
        </h1>

        <p className="text-gray-500 text-center mb-6">
          Manage your daily tasks easily
        </p>

        <TaskForm addTask={addTask} />

        <TaskList
          tasks={filteredTasks}
          toggleTask={toggleTask}
        />

        <div className="flex gap-3 justify-center mb-6">

          <button
            onClick={() => setFilter('all')}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            All
          </button>

          <button
            onClick={() => setFilter('pending')}
            className="bg-yellow-500 text-white px-4 py-2 rounded-lg"
          >
            Pending
          </button>

          <button
            onClick={() => setFilter('completed')}
            className="bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            Completed
          </button>

        </div>

    </div>
    </div>
  )
}

export default App
