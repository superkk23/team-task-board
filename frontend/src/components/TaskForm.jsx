/**
 * Task Form Component
 * Create or Edit task form (modal dialog)
 */

import { useState, useEffect } from 'react';
import { validateTaskForm } from '../utils/validation';
import './TaskForm.css';

const TaskForm = ({ mode = 'create', task, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'Medium',
    assignee: '',
    due_date: '',
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Pre-populate form in edit mode
  useEffect(() => {
    if (mode === 'edit' && task) {
      setFormData({
        title: task.title || '',
        description: task.description || '',
        priority: task.priority || 'Medium',
        assignee: task.assignee || '',
        due_date: task.due_date || '',
      });
    }
  }, [mode, task]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error for this field when user starts typing
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));

    // Validate this field
    const fieldValidation = validateField(name, formData[name]);
    if (!fieldValidation.valid) {
      setErrors((prev) => ({ ...prev, [name]: fieldValidation.error }));
    }
  };

  const validateField = (name, value) => {
    switch (name) {
      case 'title':
        if (!value || value.trim() === '') {
          return { valid: false, error: 'Title is required' };
        }
        if (value.length > 100) {
          return { valid: false, error: 'Title must not exceed 100 characters' };
        }
        return { valid: true };

      case 'priority':
        if (value && !['Low', 'Medium', 'High'].includes(value)) {
          return { valid: false, error: 'Invalid priority' };
        }
        return { valid: true };

      case 'due_date':
        if (value) {
          const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
          if (!dateRegex.test(value)) {
            return { valid: false, error: 'Use YYYY-MM-DD format' };
          }
        }
        return { valid: true };

      default:
        return { valid: true };
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate all fields
    const { valid, errors: validationErrors } = validateTaskForm(formData);

    if (!valid) {
      setErrors(validationErrors);
      setTouched({
        title: true,
        description: true,
        priority: true,
        assignee: true,
        due_date: true,
      });
      return;
    }

    onSubmit(formData);
  };

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{mode === 'create' ? 'Create New Task' : 'Edit Task'}</h2>
          <button className="modal-close" onClick={onCancel}>
            ×
          </button>
        </div>

        <form className="task-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.title ? 'error' : ''}
              placeholder="Enter task title"
              maxLength={100}
            />
            {errors.title && touched.title && (
              <span className="error-message">{errors.title}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              placeholder="Enter task description (optional)"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="priority">Priority</label>
              <select
                id="priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                onBlur={handleBlur}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="assignee">Assignee</label>
              <input
                type="text"
                id="assignee"
                name="assignee"
                value={formData.assignee}
                onChange={handleChange}
                placeholder="Assign to (optional)"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="due_date">Due Date</label>
            <input
              type="date"
              id="due_date"
              name="due_date"
              value={formData.due_date}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.due_date ? 'error' : ''}
            />
            {errors.due_date && touched.due_date && (
              <span className="error-message">{errors.due_date}</span>
            )}
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {mode === 'create' ? 'Create Task' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;
