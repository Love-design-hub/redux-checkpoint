import React from 'react';
import AddTask from './components/AddTask.js';
import ListTask from './components/ListTask.js'; 

function App() {
  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h1>My Redux Todo App</h1>
      <AddTask />
      <hr />
      <ListTask />
    </div>
  );
}

export default App;