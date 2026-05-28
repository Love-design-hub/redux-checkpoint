import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, editTask } from '../redux/actions';

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [updatedText, setUpdatedText] = useState(task.description);

  const handleUpdate = () => {
    if (updatedText.trim() === '') return;
    dispatch(editTask(task.id, updatedText)); // Edits the task
    setIsEditing(false);
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', margin: '10px 0' }}>
      <input 
        type="checkbox" 
        checked={task.isDone} 
        onChange={() => dispatch(toggleTask(task.id))} 
      />

      {isEditing ? (
        <div style={{ marginLeft: '10px' }}>
          <input 
            type="text" 
            value={updatedText} 
            onChange={(e) => setUpdatedText(e.target.value)} 
          />
          <button onClick={handleUpdate}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </div>
      ) : (
        <div style={{ marginLeft: '10px' }}>
          <span style={{ textDecoration: task.isDone ? 'line-through' : 'none', marginRight: '10px' }}>
            {task.description}
          </span>
          <button onClick={() => setIsEditing(true)}>Edit</button>
        </div>
      )}
    </div>
  );
};

export default Task;