# Quiz Game

Interactive web-based quiz game built with Express.js, Knex.js, and SQLite.

## Features

- 🎯 Multiple choice questions
- 📊 Real-time score tracking
- 🎨 Modern, responsive UI
- 💾 SQLite database with proper relationships
- 🔄 Session-based quiz management
- 📈 Progress tracking
- 🏆 Performance feedback

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run database migrations:

   ```bash
   npm run migrate
   ```

3. Seed the database with sample questions:

   ```bash
   npm run seed
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:3001`

## Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start development server with hot reload
- `npm run migrate` - Run database migrations
- `npm run rollback` - Rollback last migration
- `npm run seed` - Seed database with sample data

## Database Schema

### Tables:
- `questions` - Stores quiz questions and correct answer indexes
- `options` - Stores answer options
- `questions_options` - Junction table linking questions to their options

## API Endpoints

### Quiz Session Management:
- `POST /api/quiz/start` - Start a new quiz session
- `GET /api/quiz/session/:sessionId/question` - Get current question
- `POST /api/quiz/session/:sessionId/answer` - Submit answer
- `GET /api/quiz/session/:sessionId/results` - Get quiz results

### Single Question Mode:
- `GET /api/quiz/question/random` - Get random question
- `POST /api/quiz/answer/check` - Check single answer

## Game Flow

1. **Welcome Screen** - User starts the quiz
2. **Quiz Session** - User answers questions one by one
3. **Immediate Feedback** - Shows correct/incorrect with explanation
4. **Progress Tracking** - Visual progress bar and score counter
5. **Results Screen** - Final score with performance message

## Technologies Used

- **Backend**: Node.js, Express.js
- **Database**: SQLite with Knex.js query builder
- **Frontend**: Vanilla HTML, CSS, JavaScript
- **Architecture**: MVC pattern with proper separation of concerns

## Project Structure

```
├── server/
│   ├── config/          # Database configuration
│   ├── controllers/     # Business logic
│   ├── models/          # Data access layer
│   ├── routes/          # API routes
│   ├── migrations/      # Database schema
│   ├── seeds/           # Sample data
│   └── data/            # SQLite database files
├── public/              # Frontend assets
│   ├── index.html       # Main HTML file
│   ├── styles.css       # Styling
│   └── script.js        # Quiz game logic
└── package.json         # Dependencies and scripts
```

## Customization

- Add more questions by modifying `server/seeds/01_quiz_questions.js`
- Customize styling in `public/styles.css`
- Extend functionality in `server/controllers/quizController.js`

Enjoy the quiz! 🧠✨