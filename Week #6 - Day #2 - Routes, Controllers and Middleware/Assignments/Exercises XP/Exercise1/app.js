const express = require('express');
const indexRouter = require('./routes/index');

const app = express();
const PORT = 3001;

// Use the router
app.use('/', indexRouter);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});