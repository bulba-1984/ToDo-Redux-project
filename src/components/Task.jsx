import React, { useState } from 'react';
import { useDispatch } from 'react-redux';

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const [editing, setEditing] = useState(false);
  const [desc, setDesc] = useState(task.description);

  const toggleDone = () => dispatch({ type: 'TOGGLE_TASK', payload: task.id });
  const saveEdit = () => {
    dispatch({ type: 'EDIT_TASK', payload: { id: task.id, description: desc } });
    setEditing(false);
  };

  return (
    <div style={{ marginBottom: '10px' }}>
      {editing ? (
        <>
          <input value={desc} onChange={e => setDesc(e.target.value)} />
          <button onClick={saveEdit}>Save</button>
        </>
      ) : (
        <>
          <span 
            onClick={toggleDone} 
            style={{ textDecoration: task.isDone ? 'line-through' : 'none', cursor: 'pointer' }}
          >
            {task.description}
          </span>
          <button onClick={() => setEditing(true)}>Edit</button>
        </>
      )}
    </div>
  );
};

export default Task;
