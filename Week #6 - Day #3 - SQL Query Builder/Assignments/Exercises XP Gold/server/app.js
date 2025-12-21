const express = require('express');
const todoRoutes = require('./routes/todos');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Todo List API is running.' });
});

app.use('/api/todos', todoRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Resource not found.' });
});

app.use((err, req, res, next) => {
  // Centralized error handler to avoid leaking internal error details to clients.
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Internal server error.' });
});

module.exports = app;
