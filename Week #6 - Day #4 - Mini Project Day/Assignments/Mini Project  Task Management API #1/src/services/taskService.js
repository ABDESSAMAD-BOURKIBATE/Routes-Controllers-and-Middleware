const { randomUUID } = require('crypto');
const { readTasksFromFile, writeTasksToFile } = require('../utils/fileStorage');

async function getAllTasks() {
  return readTasksFromFile();
}

async function getTaskById(id) {
  const tasks = await readTasksFromFile();
  return tasks.find((task) => task.id === id) || null;
}

async function createTask({ title, description = '', status = 'pending', dueDate = null }) {
  const tasks = await readTasksFromFile();

  const newTask = {
    id: randomUUID(),
    title,
    description,
    status,
    dueDate,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  tasks.push(newTask);
  await writeTasksToFile(tasks);

  return newTask;
}

async function updateTask(id, updates) {
  const tasks = await readTasksFromFile();
  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    return null;
  }

  const currentTask = tasks[index];
  const updatedTask = {
    ...currentTask,
    ...updates,
    updatedAt: new Date().toISOString()
  };

  tasks[index] = updatedTask;
  await writeTasksToFile(tasks);

  return updatedTask;
}

async function deleteTask(id) {
  const tasks = await readTasksFromFile();
  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    return false;
  }

  tasks.splice(index, 1);
  await writeTasksToFile(tasks);
  return true;
}

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};
