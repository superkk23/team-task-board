/**
 * Formatter Utilities
 * Data formatting for display
 */

/**
 * Format date for display
 */
export const formatDate = (isoString) => {
  if (!isoString) return '';

  const date = new Date(isoString);
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
};

/**
 * Format priority with color
 */
export const formatPriority = (priority) => {
  const colors = {
    'Low': '#22c55e',      // green
    'Medium': '#eab308',   // yellow
    'High': '#ef4444',     // red
  };

  return {
    label: priority || 'Medium',
    color: colors[priority] || colors['Medium'],
  };
};

/**
 * Check if task is overdue
 */
export const isOverdue = (dueDate) => {
  if (!dueDate) return false;

  const taskDate = new Date(dueDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return taskDate < today;
};

/**
 * Truncate text to max length
 */
export const truncateText = (text, maxLength = 50) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

/**
 * Format status for display
 */
export const formatStatus = (status) => {
  const statusMap = {
    'todo': 'To Do',
    'in-progress': 'In Progress',
    'done': 'Done',
  };
  return statusMap[status] || status;
};
