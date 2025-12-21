const allowedStatuses = ['pending', 'in-progress', 'completed'];

function isValidDateString(value) {
  if (value === null) {
    return true;
  }

  const date = new Date(value);
  return !Number.isNaN(date.getTime());
}

function validateCreateTask(req, res, next) {
  const { title, description, status, dueDate } = req.body;

  if (!title || typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ error: 'A non-empty string "title" is required.' });
  }

  if (description !== undefined && typeof description !== 'string') {
    return res.status(400).json({ error: '"description" must be a string when provided.' });
  }

  if (status !== undefined && !allowedStatuses.includes(status)) {
    return res.status(400).json({ error: `"status" must be one of: ${allowedStatuses.join(', ')}.` });
  }

  if (dueDate !== undefined && !isValidDateString(dueDate)) {
    return res.status(400).json({ error: '"dueDate" must be a valid ISO date string or null.' });
  }

  next();
}

function validateUpdateTask(req, res, next) {
  const { title, description, status, dueDate } = req.body;
  const hasBodyContent = Object.keys(req.body || {}).length > 0;

  if (!hasBodyContent) {
    return res.status(400).json({ error: 'Provide at least one field to update.' });
  }

  if (title !== undefined && (typeof title !== 'string' || !title.trim())) {
    return res.status(400).json({ error: '"title" must be a non-empty string when provided.' });
  }

  if (description !== undefined && typeof description !== 'string') {
    return res.status(400).json({ error: '"description" must be a string when provided.' });
  }

  if (status !== undefined && !allowedStatuses.includes(status)) {
    return res.status(400).json({ error: `"status" must be one of: ${allowedStatuses.join(', ')}.` });
  }

  if (dueDate !== undefined && !isValidDateString(dueDate)) {
    return res.status(400).json({ error: '"dueDate" must be a valid ISO date string or null.' });
  }

  next();
}

module.exports = {
  allowedStatuses,
  validateCreateTask,
  validateUpdateTask
};
