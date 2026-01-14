/**
 * Task Context
 * Global task state management
 */

import { createContext, useContext, useState, useEffect } from 'react';
import * as tasksService from '../api/tasksService';

const TaskContext = createContext(null);

/**
 * Task Provider Component
 */
export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Fetch all tasks
   */
  const fetchTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await tasksService.getAllTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Create a new task
   */
  const createTask = async (taskData) => {
    setError(null);
    try {
      const newTask = await tasksService.createTask(taskData);
      setTasks((prev) => [...prev, newTask]);
      return newTask;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  /**
   * Update an existing task
   */
  const updateTask = async (id, taskData) => {
    setError(null);
    try {
      const updatedTask = await tasksService.updateTask(id, taskData);
      setTasks((prev) =>
        prev.map((task) => (task.id === id ? updatedTask : task))
      );
      return updatedTask;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  /**
   * Delete a task
   */
  const deleteTask = async (id) => {
    setError(null);
    try {
      await tasksService.deleteTask(id);
      setTasks((prev) => prev.filter((task) => task.id !== id));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  /**
   * Move task to different status
   */
  const moveTask = async (id, status) => {
    setError(null);
    try {
      const updatedTask = await tasksService.moveTask(id, status);
      setTasks((prev) =>
        prev.map((task) => (task.id === id ? updatedTask : task))
      );
      return updatedTask;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  /**
   * Get tasks filtered by status
   */
  const getTasksByStatus = (status) => {
    return tasks.filter((task) => task.status === status);
  };

  /**
   * Clear error
   */
  const clearError = () => {
    setError(null);
  };

  // Fetch tasks on mount
  useEffect(() => {
    fetchTasks();
  }, []);

  const value = {
    tasks,
    loading,
    error,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    moveTask,
    getTasksByStatus,
    clearError,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

/**
 * Hook to use task context
 */
export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};
