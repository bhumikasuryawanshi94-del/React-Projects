import React from 'react'

function TaskItem({ task, toggleTask }) {

  return (
    <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 p-4 rounded-lg">

      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
        className="w-5 h-5 accent-blue-600"
      />

      <span className={`text-gray-700 font-medium ${
        task.completed ? 'line-through text-gray-400' : ''
      }`}>
        {task.text}
      </span>

    </div>
  )
}

export default TaskItem