const express = require('express');
const path = require('path');
const morgan = require('morgan');

const userRouter = require('./routes/userRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

const publicDir = path.join(__dirname, 'public');
app.use(express.static(publicDir));

app.use('/api', userRouter);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
