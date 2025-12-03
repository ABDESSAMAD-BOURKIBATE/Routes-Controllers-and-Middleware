# 🧠 Trivia Quiz Game - Daily Challenge

A comprehensive trivia quiz application built with **Express.js** and **Express-Session** that features an interactive question-answer system with session-based score tracking and professional UI/UX design.

## 🎯 Project Overview

This is a Daily Challenge project for **Week #6 - Day #2** focusing on Routes, Controllers, and Middleware. The application demonstrates advanced Express.js routing, session management, and middleware implementation through an engaging trivia quiz game.

## ✨ Features

### 🎮 Game Features
- **10 Trivia Questions** across multiple categories (Geography, Science, Art, History, Technology, Literature)
- **Three Difficulty Levels**: Easy (1 point), Medium (2 points), Hard (3 points)
- **Session-Based Scoring**: Maintains quiz state across requests
- **Instant Feedback**: Immediate answer validation with explanations
- **Progress Tracking**: Real-time progress bar and statistics
- **Performance Grading**: A+ to D grades based on accuracy percentage
- **Category Performance Analysis**: Detailed breakdown by subject areas
- **Time Tracking**: Complete quiz duration monitoring

### 🎨 UI/UX Features
- **Glass Morphism Design**: Modern translucent containers with backdrop blur
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **Interactive Animations**: Smooth transitions, hover effects, and micro-interactions
- **Professional Typography**: Clean, readable fonts with proper hierarchy
- **Color-Coded Feedback**: Visual indicators for correct/incorrect answers
- **Confetti Animation**: Celebratory effects for high-performing users
- **Progressive Enhancement**: Fallbacks for older browsers

### 🔧 Technical Features
- **Express.js Router**: Modular route organization
- **Session Management**: Persistent quiz state using express-session
- **Input Validation**: Comprehensive answer validation and error handling
- **Error Pages**: Custom 404 and 500 error handlers with styled templates
- **RESTful API Design**: Clean URL structure following REST principles
- **Security Best Practices**: Session configuration with secure defaults

## 🏗️ Project Structure

```
Daily Challenge - Trivia Quiz Game/
├── app.js                 # Main application server
├── package.json          # Dependencies and scripts
├── routes/
│   └── quiz.js          # Quiz routes and game logic
└── README.md            # Project documentation
```

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** (v14 or higher)
- **npm** (Node Package Manager)

### Installation Steps

1. **Navigate to project directory**:
   ```bash
   cd "Daily Challenge  Trivia Quiz Game"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Access the application**:
   Open your browser and visit: `http://localhost:3004`

## 📋 Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with auto-restart
- `npm test` - Run test suite (placeholder for future tests)

## 🛠️ Dependencies

### Production Dependencies
- **express** (^4.18.2) - Web framework for Node.js
- **express-session** (^1.17.3) - Session middleware for Express
- **body-parser** (^1.20.2) - Parse incoming request bodies

### Development Dependencies
- **nodemon** (^3.0.1) - Auto-restart server during development

## 🎯 API Endpoints

### Main Routes
- **GET /** - Welcome page with game introduction
- **GET /quiz** - Start quiz or display current question
- **POST /quiz** - Submit answer and proceed to next question
- **GET /quiz/score** - View final results and detailed analysis
- **POST /quiz/restart** - Reset quiz session and start over

### Route Details

#### `GET /` - Welcome Page
- Displays animated welcome screen
- Game features overview
- Professional call-to-action button

#### `GET /quiz` - Quiz Interface
- Shows current question with multiple choice options
- Progress tracking and statistics
- Professional form interface with validation
- Auto-scroll and accessibility features

#### `POST /quiz` - Answer Submission
- Validates submitted answers
- Updates session score and progress
- Provides immediate feedback with correct answer explanation
- Handles quiz completion logic

#### `GET /quiz/score` - Results Dashboard
- Comprehensive score analysis
- Category-wise performance breakdown
- Question-by-question review
- Share functionality and restart options
- Performance-based confetti animation

## 🎲 Quiz Question Database

### Categories Covered
1. **Geography** - World capitals, countries, landmarks
2. **Science** - Physics, chemistry, astronomy
3. **Art** - Famous artists, masterpieces, art history
4. **History** - World events, important dates
5. **Technology** - Programming, innovations, digital culture
6. **Literature** - Famous authors, classic works

### Difficulty Levels
- **Easy Questions** (1 point) - Basic knowledge
- **Medium Questions** (2 points) - Intermediate concepts
- **Hard Questions** (3 points) - Advanced or specialized knowledge

## 🔧 Session Management

### Session Configuration
```javascript
{
    secret: 'trivia-quiz-secret-key',
    resave: false,
    saveUninitialized: true,
    cookie: { 
        secure: false,      // Set to true in production with HTTPS
        maxAge: 24 * 60 * 60 * 1000  // 24 hours
    }
}
```

### Session Data Structure
```javascript
session.quiz = {
    currentQuestion: 0,        // Current question index
    score: 0,                  // Total points earned
    answers: [],               // Array of answered questions
    startTime: Date,           // Quiz start timestamp
    questions: []              // Copy of questions array
}
```

## 🎨 Design System

### Color Palette
- **Primary Gradient**: `#667eea` to `#764ba2`
- **Accent Color**: `#ff6b6b` to `#ee5a24`
- **Success Color**: `#4CAF50`
- **Error Color**: `#f44336`
- **Warning Color**: `#ffeb3b`

### Typography
- **Primary Font**: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif
- **Heading Sizes**: 3.5rem (h1), 2.5rem (h2), 1.8rem (h3)
- **Body Text**: 1.1rem - 1.3rem
- **Small Text**: 0.9rem

### Animation Effects
- **Fade In Up**: Entry animations for containers
- **Bounce**: Success feedback animations
- **Shake**: Error feedback animations
- **Slide In**: Question transitions
- **Hover Effects**: Interactive element feedback

## 🛡️ Error Handling

### Input Validation
- Answer selection validation
- Session state verification
- Route parameter validation
- Form data sanitization

### Custom Error Pages
- **404 Not Found**: Styled error page with navigation
- **500 Server Error**: Graceful error handling with fallback
- **Validation Errors**: User-friendly error messages

### Error Recovery
- Automatic session recovery
- Graceful degradation for missing data
- Fallback routes for edge cases

## 🔍 Performance Features

### Frontend Optimizations
- **CSS Minification**: Inline styles for critical path
- **Image Optimization**: Emoji-based graphics (no external images)
- **Lazy Loading**: Progressive content loading
- **Responsive Design**: Optimized layouts for all devices

### Backend Optimizations
- **Session Efficiency**: Minimal session data storage
- **Route Optimization**: Efficient middleware usage
- **Memory Management**: Proper session cleanup
- **Error Boundary**: Comprehensive error catching

## 🧪 Testing Strategy

### Manual Testing Checklist
- [ ] Welcome page loads correctly
- [ ] Quiz initialization works
- [ ] Question navigation functions
- [ ] Answer validation operates properly
- [ ] Score calculation is accurate
- [ ] Session persistence works
- [ ] Results page displays correctly
- [ ] Restart functionality works
- [ ] Error pages display properly
- [ ] Mobile responsiveness

### Future Testing Enhancements
- Unit tests for quiz logic
- Integration tests for routes
- End-to-end testing with Playwright
- Performance testing with load simulation

## 🚀 Deployment Considerations

### Production Setup
1. Set `NODE_ENV=production`
2. Configure secure session cookies (`secure: true`)
3. Use process manager (PM2, Forever)
4. Set up reverse proxy (Nginx)
5. Configure HTTPS certificates
6. Implement rate limiting
7. Add request logging

### Environment Variables
```bash
NODE_ENV=production
SESSION_SECRET=your-secure-secret-here
PORT=3004
```

## 🔮 Future Enhancements

### Feature Roadmap
- [ ] **User Authentication**: Login/signup system
- [ ] **Leaderboards**: Global and personal best scores
- [ ] **Custom Quizzes**: User-generated question sets
- [ ] **Multiplayer Mode**: Real-time quiz competitions
- [ ] **Question Bank Expansion**: More categories and difficulties
- [ ] **Achievement System**: Badges and milestones
- [ ] **Social Sharing**: Enhanced sharing capabilities
- [ ] **Analytics Dashboard**: Detailed performance metrics

### Technical Improvements
- [ ] **Database Integration**: MongoDB/PostgreSQL for persistence
- [ ] **API Documentation**: Swagger/OpenAPI specifications
- [ ] **Caching System**: Redis for session management
- [ ] **WebSocket Support**: Real-time features
- [ ] **Progressive Web App**: Offline functionality
- [ ] **Docker Containerization**: Easy deployment
- [ ] **CI/CD Pipeline**: Automated testing and deployment

## 🤝 Contributing

This project is part of a coding bootcamp assignment. For educational purposes, feel free to:

1. Fork the repository
2. Create feature branches
3. Submit pull requests with improvements
4. Add new question categories
5. Enhance UI/UX components
6. Optimize performance

## 📝 License

This project is created for educational purposes as part of a web development bootcamp curriculum.

## 👨‍💻 Developer

Created with ❤️ as part of **Week #6 - Day #2** Daily Challenge focusing on Express.js Routes, Controllers, and Middleware implementation.

---

## 🎯 Learning Objectives Achieved

✅ **Express.js Router Implementation**  
✅ **Session Management with express-session**  
✅ **Middleware Usage and Configuration**  
✅ **RESTful API Design Principles**  
✅ **Form Handling and Validation**  
✅ **Error Handling and Custom Pages**  
✅ **Professional UI/UX Development**  
✅ **State Management in Web Applications**  
✅ **Responsive Web Design**  
✅ **Modern JavaScript ES6+ Features**  

---

**🚀 Ready to test your knowledge? Start the quiz and see how well you score!**