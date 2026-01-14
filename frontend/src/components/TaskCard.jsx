/**
 * Task Card Component
 * Displays individual task information
 */

import { formatPriority, truncateText, formatDate, isOverdue } from '../utils/formatters';
import './TaskCard.css';

const TaskCard = ({ task, onEdit, onDelete, onMove }) => {
  const { label, color } = formatPriority(task.priority);
  const overdue = task.due_date && isOverdue(task.due_date);

  return (
    <div className="task-card">
      <div className="task-header">
        <h4 className="task-title">{truncateText(task.title, 60)}</h4>
        <span
          className="priority-badge"
          style={{ backgroundColor: color }}
        >
          {label}
        </span>
      </div>

      {task.description && (
        <p className="task-description">{truncateText(task.description, 100)}</p>
      )}

      <div className="task-meta">
        {task.assignee && (
          <div className="task-meta-item">
            <span className="meta-icon">👤</span>
            <span>{task.assignee}</span>
          </div>
        )}

        {task.due_date && (
          <div className={`task-meta-item ${overdue ? 'overdue' : ''}`}>
            <span className="meta-icon">📅</span>
            <span>{formatDate(task.due_date)}</span>
          </div>
        )}
      </div>

      <div className="task-actions">
        <button
          className="task-action-btn edit-btn"
          onClick={() => onEdit(task.id)}
          title="Edit task"
        >
          ✏️
        </button>

        <button
          className="task-action-btn move-left-btn"
          onClick={() => onMove(task.id, 'left')}
          title="Move left"
          disabled={task.status === 'todo'}
        >
          ←
        </button>

        <button
          className="task-action-btn move-right-btn"
          onClick={() => onMove(task.id, 'right')}
          title="Move right"
          disabled={task.status === 'done'}
        >
          →
        </button>

        <button
          className="task-action-btn delete-btn"
          onClick={() => onDelete(task.id)}
          title="Delete task"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
