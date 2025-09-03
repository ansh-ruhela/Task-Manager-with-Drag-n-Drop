import React from 'react'
import './TaskCard.css'

const TaskCard = ({task, handleDrag, handleEdit, handleDelete}) => {
  return (
    <div className="taskItem" 
        key={task.id}
        draggable
        onDrag={(e) => {handleDrag(e, task)}}>
        <p>{task.title}</p>
        <div className="taskItemIcon">
            <span className='btn'
                  onClick={() => handleEdit(task)}
                >🖉</span>
            <span className='btn'
                  onClick={() => handleDelete(task.id)}
                >🗑️</span>
        </div>
    </div>
  )
}

export default TaskCard