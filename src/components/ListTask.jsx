import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import Task from './Task';

const ListTask = () => {
  const tasks = useSelector(state => state.tasks);
  const [filter, setFilter] = useState('all');

  const filteredTasks = tasks.filter(task => 
    filter === 'all' ? true : filter === 'done' ? task.isDone : !task.isDone
  );

  return (
    <div>
      <div>
        <button onClick={() => setFilter('all')}>Toutes</button>
        <button onClick={() => setFilter('done')}>Fait</button>
        <button onClick={() => setFilter('todo')}>Pas fait</button>
      </div>
      {filteredTasks.map(task => <Task key={task.id} task={task} />)}
    </div>
  );
};

export default ListTask;
