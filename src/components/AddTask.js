import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask, setFilter } from '../redux/actions';

const AddTask = () => {
  const [text, setText] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() === '') return;
    
    dispatch(addTask(text)); // Adds the newTodo
    setText(''); 
  };

  return (
    <div style={{ marginBottom: '20px' }}>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Add a new task..." 
          value={text} 
          onChange={(e) => setText(e.target.value)} 
        />
        <button type="submit">Add Task</button>
      </form>

      {/* Filter items by status */}
      <div style={{ marginTop: '15px' }}>
        <button onClick={() => dispatch(setFilter('all'))}>All</button>
        <button onClick={() => dispatch(setFilter('done'))}>Done</button>
        <button onClick={() => dispatch(setFilter('not'))}>Not Done</button>
      </div>
    </div>
  );
};

export default AddTask;