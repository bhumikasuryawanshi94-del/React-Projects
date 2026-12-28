import React from 'react'

import TaskItem from './TaskItem'

function TaskList({ tasks, toggleTask }) {

  return (
    <div className="space-y-3">

      {tasks.length === 0 ? (

        <p className="text-center text-gray-400 py-6">
          No tasks found! Add a new task.
        </p>

      ) : (

        tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            toggleTask={toggleTask}
          />
        ))

      )}

    </div>
  )
}

export default TaskList