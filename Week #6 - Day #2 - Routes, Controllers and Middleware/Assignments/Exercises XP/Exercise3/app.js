const express = require('express');
const booksRouter = require('./routes/books');

const app = express();
const PORT = 3003;

// Middleware to parse JSON
app.use(express.json());

// Use the books router
app.use('/books', booksRouter);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});