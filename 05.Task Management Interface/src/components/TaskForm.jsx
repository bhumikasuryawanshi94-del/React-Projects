import React from 'react'
import { useState } from 'react'

function TaskForm({ addTask }) {

  const [task, setTask] = useState('')

  return (
    <div className="flex gap-2 mb-6">

      <input
        type="text"
        placeholder="Enter your task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
        className="flex-1 border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-400"
      />

      <button
        onClick={() => {
        if (task.trim()) {
            addTask(task)
            setTask('')
        }
        }}
        className="bg-blue-600 text-white px-5 rounded-lg hover:bg-blue-700"
        >Add Task
    </button>
    
    </div>
  )
}

export default TaskForm