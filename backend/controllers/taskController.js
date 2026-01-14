/**
 * Task Controller
 * Handles all business logic for task operations
 */

const { query, get, run } = require('../database/db');

/**
 * Get all tasks with optional filtering
 */
const getAllTasks = async (req, res) => {
  try {
    const { status, priority, assignee } = req.query;

    let sql = 'SELECT * FROM tasks';
    const params = [];
    const conditions = [];

    // Build WHERE clause based on filters
    if (status) {
      conditions.push('status = ?');
      params.push(status);
    }
    if (priority) {
      conditions.push('priority = ?');
      params.push(priority);
    }
    if (assignee) {
      conditions.push('assignee = ?');
      params.push(assignee);
    }

    if (conditions.length > 0) {
      sql += ' WHERE ' + conditions.join(' AND ');
    }

    // Order by created_at descending (newest first)
    sql += ' ORDER BY created_at DESC';

    const tasks = await query(sql, params);

    res.json({
      success: true,
      data: tasks,
      count: tasks.length
    });
  } catch (err) {
    console.error('Error fetching tasks:', err.message);
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve tasks'
    });
  }
};

/**
 * Get a single task by ID
 */
const getTaskById = async (req, res) => {
  try {
    const { id } = req.params;
    const sql = 'SELECT * FROM tasks WHERE id = ?';
    const task = await get(sql, [id]);

    if (!task) {
      return res.status(404).json({
        success: false,
        error: 'Task not found'
      });
    }

    res.json({
      success: true,
      data: task
    });
  } catch (err) {
    console.error('Error fetching task:', err.message);
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve task'
    });
  }
};

/**
 * Create a new task
 */
const createTask = async (req, res) => {
  try {
    const { title, description, priority, assignee, due_date } = req.body;

    // Use defaults for optional fields
    const taskPriority = priority || 'Medium';
    const taskStatus = 'todo';

    const sql = `
      INSERT INTO tasks (title, description, priority, assignee, due_date, status)
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    const params = [
      title,
      description || null,
      taskPriority,
      assignee || null,
      due_date || null,
      taskStatus
    ];

    const result = await run(sql, params);

    // Fetch the created task to return it
    const newTask = await get('SELECT * FROM tasks WHERE id = ?', [result.id]);

    res.status(201).json({
      success: true,
      data: newTask
    });
  } catch (err) {
    console.error('Error creating task:', err.message);

    // Check for constraint violations
    if (err.message.includes('CHECK constraint')) {
      return res.status(400).json({
        success: false,
        error: 'Invalid data: constraint violation'
      });
    }

    res.status(500).json({
      success: false,
      error: 'Failed to create task'
    });
  }
};

/**
 * Update an existing task
 */
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, priority, assignee, due_date, status } = req.body;

    // Check if task exists
    const existingTask = await get('SELECT * FROM tasks WHERE id = ?', [id]);
    if (!existingTask) {
      return res.status(404).json({
        success: false,
        error: 'Task not found'
      });
    }

    // Build UPDATE statement dynamically based on provided fields
    const updates = [];
    const params = [];

    if (title !== undefined) {
      updates.push('title = ?');
      params.push(title);
    }
    if (description !== undefined) {
      updates.push('description = ?');
      params.push(description);
    }
    if (priority !== undefined) {
      updates.push('priority = ?');
      params.push(priority);
    }
    if (assignee !== undefined) {
      updates.push('assignee = ?');
      params.push(assignee);
    }
    if (due_date !== undefined) {
      updates.push('due_date = ?');
      params.push(due_date);
    }
    if (status !== undefined) {
      updates.push('status = ?');
      params.push(status);
    }

    // Always update updated_at timestamp
    updates.push("updated_at = datetime('now')");

    if (updates.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'No fields provided for update'
      });
    }

    params.push(id); // Add ID for WHERE clause

    const sql = `UPDATE tasks SET ${updates.join(', ')} WHERE id = ?`;
    await run(sql, params);

    // Fetch and return the updated task
    const updatedTask = await get('SELECT * FROM tasks WHERE id = ?', [id]);

    res.json({
      success: true,
      data: updatedTask
    });
  } catch (err) {
    console.error('Error updating task:', err.message);

    if (err.message.includes('CHECK constraint')) {
      return res.status(400).json({
        success: false,
        error: 'Invalid data: constraint violation'
      });
    }

    res.status(500).json({
      success: false,
      error: 'Failed to update task'
    });
  }
};

/**
 * Delete a task
 */
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if task exists
    const existingTask = await get('SELECT * FROM tasks WHERE id = ?', [id]);
    if (!existingTask) {
      return res.status(404).json({
        success: false,
        error: 'Task not found'
      });
    }

    // Delete the task
    await run('DELETE FROM tasks WHERE id = ?', [id]);

    res.json({
      success: true,
      message: 'Task deleted successfully',
      data: { id }
    });
  } catch (err) {
    console.error('Error deleting task:', err.message);
    res.status(500).json({
      success: false,
      error: 'Failed to delete task'
    });
  }
};

/**
 * Move a task to a different status (convenience endpoint)
 */
const moveTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Check if task exists
    const existingTask = await get('SELECT * FROM tasks WHERE id = ?', [id]);
    if (!existingTask) {
      return res.status(404).json({
        success: false,
        error: 'Task not found'
      });
    }

    // Update task status and timestamp
    const sql = `
      UPDATE tasks
      SET status = ?, updated_at = datetime('now')
      WHERE id = ?
    `;

    await run(sql, [status, id]);

    // Fetch and return the updated task
    const updatedTask = await get('SELECT * FROM tasks WHERE id = ?', [id]);

    res.json({
      success: true,
      data: updatedTask
    });
  } catch (err) {
    console.error('Error moving task:', err.message);

    if (err.message.includes('CHECK constraint')) {
      return res.status(400).json({
        success: false,
        error: 'Invalid status value'
      });
    }

    res.status(500).json({
      success: false,
      error: 'Failed to move task'
    });
  }
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  moveTask
};
