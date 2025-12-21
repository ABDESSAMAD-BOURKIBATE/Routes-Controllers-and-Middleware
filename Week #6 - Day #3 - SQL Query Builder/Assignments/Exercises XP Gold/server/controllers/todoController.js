const Todo = require('../models/Todo');

async function createTodo(req, res, next) {
  try {
    const { title, completed } = req.body;

    if (typeof title !== 'string' || title.trim().length === 0) {
      return res.status(400).json({ error: 'A non-empty string "title" is required.' });
    }

    if (completed !== undefined && typeof completed !== 'boolean') {
      return res.status(400).json({ error: '"completed" must be a boolean when provided.' });
    }

    const todo = await Todo.create({
      title: title.trim(),
      completed
    });

    res.status(201).json(todo);
  } catch (error) {
    next(error);
  }
}

async function getTodos(req, res, next) {
  try {
    const todos = await Todo.findAll();
    res.json(todos);
  } catch (error) {
    next(error);
  }
}

async function getTodoById(req, res, next) {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({ error: 'Todo not found.' });
    }

    res.json(todo);
  } catch (error) {
    next(error);
  }
}

async function updateTodo(req, res, next) {
  try {
    const { title, completed } = req.body;

    if (
      title !== undefined &&
      (typeof title !== 'string' || title.trim().length === 0)
    ) {
      return res.status(400).json({ error: '"title" must be a non-empty string when provided.' });
    }

    if (completed !== undefined && typeof completed !== 'boolean') {
      return res.status(400).json({ error: '"completed" must be a boolean when provided.' });
    }

    const updates = {};

    if (title !== undefined) {
      updates.title = title.trim();
    }

    if (completed !== undefined) {
      updates.completed = completed;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: 'Provide at least one field to update.' });
    }

    const updatedTodo = await Todo.update(req.params.id, updates);

    if (!updatedTodo) {
      return res.status(404).json({ error: 'Todo not found.' });
    }

    res.json(updatedTodo);
  } catch (error) {
    next(error);
  }
}

async function deleteTodo(req, res, next) {
  try {
    const deletedCount = await Todo.remove(req.params.id);

    if (!deletedCount) {
      return res.status(404).json({ error: 'Todo not found.' });
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createTodo,
  getTodos,
  getTodoById,
  updateTodo,
  deleteTodo
};
