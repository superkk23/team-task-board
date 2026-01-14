/**
 * Validation Utilities
 * Client-side input validation functions
 */

/**
 * Validate task title
 */
export const validateTitle = (title) => {
  if (!title || title.trim() === '') {
    return { valid: false, error: 'Title is required' };
  }
  if (typeof title !== 'string') {
    return { valid: false, error: 'Title must be a string' };
  }
  if (title.length > 100) {
    return { valid: false, error: 'Title must not exceed 100 characters' };
  }
  return { valid: true };
};

/**
 * Validate priority
 */
export const validatePriority = (priority) => {
  if (!priority) {
    return { valid: true }; // Optional, has default
  }
  if (!['Low', 'Medium', 'High'].includes(priority)) {
    return { valid: false, error: "Priority must be 'Low', 'Medium', or 'High'" };
  }
  return { valid: true };
};

/**
 * Validate due date
 */
export const validateDueDate = (dueDate) => {
  if (!dueDate) {
    return { valid: true }; // Optional
  }
  if (typeof dueDate !== 'string') {
    return { valid: false, error: 'Due date must be a string' };
  }

  // Check YYYY-MM-DD format
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(dueDate)) {
    return { valid: false, error: 'Due date must be in YYYY-MM-DD format' };
  }

  // Check if it's a valid date
  const date = new Date(dueDate);
  if (isNaN(date.getTime())) {
    return { valid: false, error: 'Due date must be a valid date' };
  }

  return { valid: true };
};

/**
 * Validate entire task form
 */
export const validateTaskForm = (data) => {
  const errors = {};
  let isValid = true;

  // Title validation
  const titleResult = validateTitle(data.title);
  if (!titleResult.valid) {
    errors.title = titleResult.error;
    isValid = false;
  }

  // Priority validation
  const priorityResult = validatePriority(data.priority);
  if (!priorityResult.valid) {
    errors.priority = priorityResult.error;
    isValid = false;
  }

  // Due date validation
  const dueDateResult = validateDueDate(data.due_date);
  if (!dueDateResult.valid) {
    errors.due_date = dueDateResult.error;
    isValid = false;
  }

  return { valid: isValid, errors };
};
