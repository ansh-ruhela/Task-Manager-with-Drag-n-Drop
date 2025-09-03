import React from 'react'
import TaskCard from './TaskCard'
const TaskColumn = ({columnName,handleDrag, handleOnDrop, handleOnDragOver, tasks, handleEdit, handleDelete}) => {
  return (
    <section
        className={columnName}
        taskStatus={columnName}/*we will read value of this custom attribute using event object*/
        onDrop={handleOnDrop}
        onDragOver={handleOnDragOver}>
        <div className="sectionHeading">{columnName}</div>
            {
            tasks.filter((task) => task.status === columnName).map((task) => (
                <TaskCard task={task} 
                          handleDrag={handleDrag} 
                          handleEdit={handleEdit}
                          handleDelete={handleDelete}/>
                ))
            }
    </section>
  )
}

export default TaskColumn