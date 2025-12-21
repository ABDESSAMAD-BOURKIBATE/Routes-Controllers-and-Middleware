import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import routes from '#@/routes/index.js';
import { connectMongo } from '#@/databases/connect-mongo.js';

// ES module __dirname equivalent
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Serve static files from public directory
app.use(express.static(path.join(__dirname, '..', 'public')));

// API routes
app.get('/', (req, res) => {
  res.json({ message: 'API running', time: new Date().toISOString() });
});

app.use(routes);

// Generic error handler
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status || 500;
  res.status(status).json({ message: err.message || 'Internal server error' });
});

const PORT = process.env.PORT || 4003;

async function start() {
  try {
    const mongoUrl = process.env.MONGO_URI || process.env.MONGO_URL;
    await connectMongo(mongoUrl);
    console.log('Mongo connected');
    app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
}

start();
