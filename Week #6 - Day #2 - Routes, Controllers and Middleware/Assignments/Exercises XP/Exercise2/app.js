const express = require('express');
const todosRouter = require('./routes/todos');

const app = express();
const PORT = 3002;

// Middleware to parse JSON
app.use(express.json());

// Use the todos router
app.use('/todos', todosRouter);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});