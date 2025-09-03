import React, { useState } from 'react'
import './App.css'
import TaskColumn from './components/TaskColumn'

const App = () => {
  const TODO = "todo"
  const DOING = "doing"
  const DONE = "done"

  const [value, setValue] = useState("")
  const [tasks, setTasks] = useState([])
  const [dragTask, setDragTask] = useState(null)
  const [updateTask, setUpdateTask] = useState(null)

  const handleChange = (e) => {
    setValue(e.target.value) // ✅ no preventDefault needed here
  }

const handleSubmit = (e) => {
  e.preventDefault()
  if (value.trim() === "") return

  if (updateTask) {
    // replace the old task with the updated one
    const updatedTasks = tasks.map((task) =>
      task.id === updateTask.id
        ? { ...task, title: value } // ✅ keep status/id, update title
        : task
    )
    setTasks(updatedTasks)
    setUpdateTask(null)
  } else {
    // add new task
    const newTask = {
      title: value,
      status: TODO,
      id: Date.now()
    }
    setTasks((prev) => [...prev, newTask])
  }

  setValue("")
}

  const handleDrag = (e, task) => {
    setDragTask(task)
  }

  const handleOnDragOver = (e) => {
    e.preventDefault()
  }

  const handleOnDrop = (e) => {
    const status = e.target.getAttribute("taskStatus")
    const updatedTask = { ...dragTask, status: status }
    const newTasks = tasks.map((task) =>
      task.id === dragTask.id ? updatedTask : task
    )
    setTasks(newTasks)
    setDragTask(null)//ye karna bhul gaya tha
  }

  const handleDelete = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId))
  }

  const handleEdit = (task) => {
    setUpdateTask(task)
    setValue(task.title)
  }

  return (
    <div className="app">
      <div className="appHeader">
        <div className="appTitle">Task Manager</div>
        <form onSubmit={handleSubmit}>
          <div className="taskInput">
            <input
              type="text"
              placeholder="Add a new task"
              value={value}
              onChange={handleChange} // ✅ only input handles change
            />
            <button type="submit" className="taskSubmit">
              + Add Task
            </button>
          </div>
        </form>
      </div>

      <div className="appMain">
        <TaskColumn
          columnName={TODO}
          handleDrag={handleDrag}
          handleOnDrop={handleOnDrop}
          handleOnDragOver={handleOnDragOver}
          tasks={tasks}
          handleDelete={handleDelete}
          handleEdit={handleEdit}
        />

        <TaskColumn
          columnName={DOING}
          handleDrag={handleDrag}
          handleOnDrop={handleOnDrop}
          handleOnDragOver={handleOnDragOver}
          tasks={tasks}
          handleDelete={handleDelete}
          handleEdit={handleEdit}
        />

        <TaskColumn
          columnName={DONE}
          handleDrag={handleDrag}
          handleDelete={handleDelete}
          handleEdit={handleEdit}
          handleOnDrop={handleOnDrop}
          handleOnDragOver={handleOnDragOver}
          tasks={tasks}
        />
      </div>
    </div>
  )
}

export default App
