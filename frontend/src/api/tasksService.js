/**
 * Task Service
 * Handles all HTTP communication with the backend API
 */

const API_BASE = 'http://localhost:5000/api/tasks';

/**
 * Get all tasks with optional filters
 */
export const getAllTasks = async (filters = {}) => {
  const queryParams = new URLSearchParams();
  if (filters.status) queryParams.append('status', filters.status);
  if (filters.priority) queryParams.append('priority', filters.priority);
  if (filters.assignee) queryParams.append('assignee', filters.assignee);

  const url = queryParams.toString() ? `${API_BASE}?${queryParams}` : API_BASE;

  const response = await fetch(url);
  const data = await response.json();

  if (!data.success) {
    throw new Error(data.error || 'Failed to fetch tasks');
  }

  return data.data;
};

/**
 * Get a single task by ID
 */
export const getTaskById = async (id) => {
  const response = await fetch(`${API_BASE}/${id}`);
  const data = await response.json();

  if (!data.success) {
    throw new Error(data.error || 'Failed to fetch task');
  }

  return data.data;
};

/**
 * Create a new task
 */
export const createTask = async (taskData) => {
  const response = await fetch(API_BASE, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(taskData),
  });

  const data = await response.json();

  if (!data.success) {
    throw new Error(data.error || 'Failed to create task');
  }

  return data.data;
};

/**
 * Update an existing task
 */
export const updateTask = async (id, taskData) => {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(taskData),
  });

  const data = await response.json();

  if (!data.success) {
    throw new Error(data.error || 'Failed to update task');
  }

  return data.data;
};

/**
 * Delete a task
 */
export const deleteTask = async (id) => {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: 'DELETE',
  });

  const data = await response.json();

  if (!data.success) {
    throw new Error(data.error || 'Failed to delete task');
  }

  return data;
};

/**
 * Move a task to a different status (convenience endpoint)
 */
export const moveTask = async (id, status) => {
  const response = await fetch(`${API_BASE}/${id}/move`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ status }),
  });

  const data = await response.json();

  if (!data.success) {
    throw new Error(data.error || 'Failed to move task');
  }

  return data.data;
};
