const taskService = require('../services/taskService');

async function getTasks(req, res, next) {
  try {
    const tasks = await taskService.getAllTasks();
    res.json(tasks);
  } catch (error) {
    next(error);
  }
}

async function getTask(req, res, next) {
  try {
    const { id } = req.params;
    const task = await taskService.getTaskById(id);

    if (!task) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    res.json(task);
  } catch (error) {
    next(error);
  }
}

async function createTask(req, res, next) {
  try {
    const { title, description = '', status = 'pending', dueDate = null } = req.body;

    const task = await taskService.createTask({
      title: title.trim(),
      description: description?.trim?.() || '',
      status,
      dueDate: dueDate ?? null
    });

    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
}

async function updateTask(req, res, next) {
  try {
    const { id } = req.params;
    const { title, description, status, dueDate } = req.body;

    const updates = {};

    if (title !== undefined) {
      updates.title = title.trim();
    }

    if (description !== undefined) {
      updates.description = description?.trim?.() || '';
    }

    if (status !== undefined) {
      updates.status = status;
    }

    if (dueDate !== undefined) {
      updates.dueDate = dueDate;
    }

    const updatedTask = await taskService.updateTask(id, updates);

    if (!updatedTask) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    res.json(updatedTask);
  } catch (error) {
    next(error);
  }
}

async function deleteTask(req, res, next) {
  try {
    const { id } = req.params;
    const deleted = await taskService.deleteTask(id);

    if (!deleted) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask
};
