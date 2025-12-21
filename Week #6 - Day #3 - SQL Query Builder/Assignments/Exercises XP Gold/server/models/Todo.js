const db = require('../config/database');

const TABLE_NAME = 'tasks';

const serialize = (todo) => ({
  id: todo.id,
  title: todo.title,
  completed: Boolean(todo.completed)
});

const normalizeCompleted = (value) => {
  if (value === undefined) {
    return undefined;
  }
  return value ? 1 : 0;
};

async function findAll() {
  const rows = await db(TABLE_NAME).select('id', 'title', 'completed');
  return rows.map(serialize);
}

async function findById(id) {
  const row = await db(TABLE_NAME).where({ id }).first();
  return row ? serialize(row) : null;
}

async function create({ title, completed = false }) {
  const payload = {
    title,
    completed: normalizeCompleted(completed) ?? 0
  };

  const [id] = await db(TABLE_NAME).insert(payload);
  return findById(id);
}

async function update(id, updates) {
  const changes = {};

  if (Object.prototype.hasOwnProperty.call(updates, 'title')) {
    changes.title = updates.title;
  }

  if (Object.prototype.hasOwnProperty.call(updates, 'completed')) {
    changes.completed = normalizeCompleted(updates.completed);
  }

  if (Object.keys(changes).length === 0) {
    return findById(id);
  }

  const affectedRows = await db(TABLE_NAME).where({ id }).update(changes);
  if (!affectedRows) {
    return null;
  }

  return findById(id);
}

async function remove(id) {
  return db(TABLE_NAME).where({ id }).del();
}

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove
};
