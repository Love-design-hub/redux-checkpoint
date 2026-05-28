import React from 'react';
import { useSelector } from 'react-redux';
import Task from './Task';

const ListTask = () => {
  const tasks = useSelector((state) => state.tasks);
  const currentFilter = useSelector((state) => state.filter);

  // Filters the tasks seamlessly
  const filteredTasks = tasks.filter((task) => {
    if (currentFilter === 'done') return task.isDone;
    if (currentFilter === 'not') return !task.isDone;
    return true; 
  });

  return (
    <div>
      {filteredTasks.length === 0 ? (
        <p style={{ color: 'gray' }}>No tasks found.</p>
      ) : (
        filteredTasks.map((task) => (
          <Task key={task.id} task={task} />
        ))
      )}
    </div>
  );
};

export default ListTask;