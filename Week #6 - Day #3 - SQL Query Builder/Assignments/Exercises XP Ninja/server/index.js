const app = require('./app');

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Quiz Game Server listening on port ${PORT}`);
  console.log(`Open http://localhost:${PORT} to play the quiz`);
});