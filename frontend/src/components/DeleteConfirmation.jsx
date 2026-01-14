/**
 * Delete Confirmation Component
 * Confirmation modal before task deletion
 */

import './DeleteConfirmation.css';

const DeleteConfirmation = ({ task, onConfirm, onCancel }) => {
  const handleConfirm = () => {
    onConfirm();
  };

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content modal-small" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Delete Task?</h2>
          <button className="modal-close" onClick={onCancel}>
            ×
          </button>
        </div>

        <div className="modal-body">
          <p className="delete-confirmation-text">
            Are you sure you want to delete the task:
          </p>
          <p className="delete-task-title">"{task.title}"</p>
          <p className="delete-warning">This action cannot be undone.</p>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button className="btn btn-danger" onClick={handleConfirm}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmation;
