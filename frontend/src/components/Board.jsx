/**
 * Board Component
 * Main board container managing three columns
 */

import { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import Column from './Column';
import TaskForm from './TaskForm';
import DeleteConfirmation from './DeleteConfirmation';
import ErrorMessage from './ErrorMessage';
import './Board.css';

const Board = () => {
  const { loading, error, tasks, createTask, updateTask, deleteTask, clearError } = useTasks();

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);

  const handleCreateTask = async (taskData) => {
    try {
      await createTask(taskData);
      setShowCreateForm(false);
    } catch (err) {
      // Error already set in context
    }
  };

  const handleEditTask = (taskId) => {
    const task = tasks.find((t) => t.id === taskId);
    if (task) {
      setEditingTask(task);
    }
  };

  const handleUpdateTask = async (taskData) => {
    try {
      await updateTask(editingTask.id, taskData);
      setEditingTask(null);
    } catch (err) {
      // Error already set in context
    }
  };

  const handleDeleteTask = (taskId) => {
    const task = tasks.find((t) => t.id === taskId);
    if (task) {
      setDeletingTask(task);
    }
  };

  const handleConfirmDelete = async () => {
    try {
      await deleteTask(deletingTask.id);
      setDeletingTask(null);
    } catch (err) {
      // Error already set in context
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading tasks...</p>
      </div>
    );
  }

  return (
    <div className="board">
      <div className="board-header">
        <h1>Team Task Board</h1>
        <button
          className="btn btn-primary btn-large"
          onClick={() => setShowCreateForm(true)}
        >
          + Add Task
        </button>
      </div>

      <div className="columns-container">
        <Column title="To Do" status="todo" onEditTask={handleEditTask} onDelete={handleDeleteTask} />
        <Column title="In Progress" status="in-progress" onEditTask={handleEditTask} onDelete={handleDeleteTask} />
        <Column title="Done" status="done" onEditTask={handleEditTask} onDelete={handleDeleteTask} />
      </div>

      {/* Create Task Modal */}
      {showCreateForm && (
        <TaskForm
          mode="create"
          onSubmit={handleCreateTask}
          onCancel={() => setShowCreateForm(false)}
        />
      )}

      {/* Edit Task Modal */}
      {editingTask && (
        <TaskForm
          mode="edit"
          task={editingTask}
          onSubmit={handleUpdateTask}
          onCancel={() => setEditingTask(null)}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deletingTask && (
        <DeleteConfirmation
          task={deletingTask}
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeletingTask(null)}
        />
      )}

      {/* Error Message */}
      {error && (
        <ErrorMessage message={error} onDismiss={clearError} />
      )}
    </div>
  );
};

export default Board;
