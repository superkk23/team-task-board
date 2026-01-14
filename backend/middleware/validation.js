/**
 * Input validation middleware
 * Validates request data before it reaches controllers
 */

/**
 * Validate task data for create/update operations
 */
const validateTask = (req, res, next) => {
  const { title, description, priority, assignee, due_date, status } = req.body;
  const errors = [];

  // Title validation
  if (title === undefined || title === null || title === '') {
    errors.push('Title is required');
  } else if (typeof title !== 'string') {
    errors.push('Title must be a string');
  } else if (title.length > 100) {
    errors.push('Title must not exceed 100 characters');
  }

  // Description validation (optional)
  if (description !== undefined && description !== null && description !== '') {
    if (typeof description !== 'string') {
      errors.push('Description must be a string');
    }
  }

  // Priority validation (optional, defaults to 'Medium')
  if (priority !== undefined && priority !== null && priority !== '') {
    if (!['Low', 'Medium', 'High'].includes(priority)) {
      errors.push("Priority must be 'Low', 'Medium', or 'High'");
    }
  }

  // Assignee validation (optional)
  if (assignee !== undefined && assignee !== null && assignee !== '') {
    if (typeof assignee !== 'string') {
      errors.push('Assignee must be a string');
    } else if (assignee.length > 100) {
      errors.push('Assignee must not exceed 100 characters');
    }
  }

  // Due date validation (optional)
  if (due_date !== undefined && due_date !== null && due_date !== '') {
    if (typeof due_date !== 'string') {
      errors.push('Due date must be a string');
    } else {
      // Validate ISO 8601 date format (YYYY-MM-DD)
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
      if (!dateRegex.test(due_date)) {
        errors.push('Due date must be in YYYY-MM-DD format');
      } else {
        // Check if it's a valid date
        const date = new Date(due_date);
        if (isNaN(date.getTime())) {
          errors.push('Due date must be a valid date');
        }
      }
    }
  }

  // Status validation (optional, defaults to 'todo')
  if (status !== undefined && status !== null && status !== '') {
    if (!['todo', 'in-progress', 'done'].includes(status)) {
      errors.push("Status must be 'todo', 'in-progress', or 'done'");
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      error: errors.join('. ')
    });
  }

  next();
};

/**
 * Validate task ID parameter
 */
const validateTaskId = (req, res, next) => {
  const { id } = req.params;

  if (!id || isNaN(parseInt(id))) {
    return res.status(400).json({
      success: false,
      error: 'Invalid task ID'
    });
  }

  next();
};

/**
 * Validate status for move endpoint
 */
const validateMoveTask = (req, res, next) => {
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({
      success: false,
      error: 'Status is required'
    });
  }

  if (!['todo', 'in-progress', 'done'].includes(status)) {
    return res.status(400).json({
      success: false,
      error: "Invalid status. Must be 'todo', 'in-progress', or 'done'"
    });
  }

  next();
};

/**
 * Validate query parameters for filtering
 */
const validateQueryFilters = (req, res, next) => {
  const { status, priority, assignee } = req.query;
  const validStatuses = ['todo', 'in-progress', 'done'];
  const validPriorities = ['Low', 'Medium', 'High'];

  if (status && !validStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      error: `Invalid status filter. Must be one of: ${validStatuses.join(', ')}`
    });
  }

  if (priority && !validPriorities.includes(priority)) {
    return res.status(400).json({
      success: false,
      error: `Invalid priority filter. Must be one of: ${validPriorities.join(', ')}`
    });
  }

  next();
};

module.exports = {
  validateTask,
  validateTaskId,
  validateMoveTask,
  validateQueryFilters
};
