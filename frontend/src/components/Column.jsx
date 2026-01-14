/**
 * Column Component
 * Single Kanban column with drop zone functionality
 */

import { useTasks } from '../context/TaskContext';
import TaskCard from './TaskCard';
import './Column.css';

const Column = ({ title, status, onEditTask, onDelete }) => {
  const { getTasksByStatus, moveTask } = useTasks();
  const tasks = getTasksByStatus(status);

  const handleMove = (taskId, direction) => {
    const statusMap = {
      'todo': { left: null, right: 'in-progress' },
      'in-progress': { left: 'todo', right: 'done' },
      'done': { left: 'in-progress', right: null },
    };

    const newStatus = statusMap[status][direction];
    if (newStatus) {
      moveTask(taskId, newStatus);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const taskId = parseInt(e.dataTransfer.getData('text/plain'));
    if (taskId) {
      moveTask(taskId, status);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <div
      className="column"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <div className="column-header">
        <h3 className="column-title">{title}</h3>
        <span className="task-count">{tasks.length}</span>
      </div>

      <div className="column-tasks">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={onEditTask}
            onDelete={onDelete}
            onMove={handleMove}
          />
        ))}

        {tasks.length === 0 && (
          <div className="empty-column">
            <p>No tasks</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Column;
