/**
 * Task Routes
 * Defines all API endpoints for task operations
 */

const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const {
  validateTask,
  validateTaskId,
  validateMoveTask,
  validateQueryFilters
} = require('../middleware/validation');

/**
 * GET /api/tasks
 * Get all tasks with optional filtering
 * Query params: status, priority, assignee
 */
router.get('/tasks', validateQueryFilters, taskController.getAllTasks);

/**
 * GET /api/tasks/:id
 * Get a single task by ID
 */
router.get('/tasks/:id', validateTaskId, taskController.getTaskById);

/**
 * POST /api/tasks
 * Create a new task
 * Body: { title, description?, priority?, assignee?, due_date? }
 */
router.post('/tasks', validateTask, taskController.createTask);

/**
 * PUT /api/tasks/:id
 * Update an existing task (partial or full update)
 * Body: { title?, description?, priority?, assignee?, due_date?, status? }
 */
router.put('/tasks/:id', validateTaskId, validateTask, taskController.updateTask);

/**
 * DELETE /api/tasks/:id
 * Delete a task by ID
 */
router.delete('/tasks/:id', validateTaskId, taskController.deleteTask);

/**
 * PATCH /api/tasks/:id/move
 * Move a task to a different status (convenience endpoint for drag-drop)
 * Body: { status }
 */
router.patch('/tasks/:id/move', validateTaskId, validateMoveTask, taskController.moveTask);

module.exports = router;
