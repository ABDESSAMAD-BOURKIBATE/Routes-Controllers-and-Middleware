const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const quizRouter = require('./routes/quiz');

const app = express();
const PORT = 3004;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Session configuration
app.use(session({
    secret: 'trivia-quiz-secret-key',
    resave: false,
    saveUninitialized: true,
    cookie: { 
        secure: false, // Set to true in production with HTTPS
        maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
}));

// Serve static files
app.use(express.static('public'));

// Use quiz router
app.use('/quiz', quizRouter);

// Home route
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>🧠 Trivia Quiz Challenge</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                }
                
                .welcome-container {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(20px);
                    padding: 4rem;
                    border-radius: 30px;
                    text-align: center;
                    box-shadow: 0 25px 50px rgba(0,0,0,0.2);
                    border: 1px solid rgba(255,255,255,0.1);
                    max-width: 600px;
                    animation: fadeInUp 0.8s ease-out;
                }
                
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                h1 {
                    font-size: 3.5rem;
                    margin-bottom: 1rem;
                    text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
                    animation: pulse 2s infinite alternate;
                }
                
                @keyframes pulse {
                    from { transform: scale(1); }
                    to { transform: scale(1.05); }
                }
                
                .subtitle {
                    font-size: 1.3rem;
                    margin-bottom: 2rem;
                    opacity: 0.9;
                    line-height: 1.6;
                }
                
                .start-btn {
                    display: inline-block;
                    background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
                    color: white;
                    padding: 18px 40px;
                    text-decoration: none;
                    border-radius: 50px;
                    font-size: 1.3rem;
                    font-weight: 600;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    transition: all 0.3s ease;
                    box-shadow: 0 10px 30px rgba(255, 107, 107, 0.3);
                }
                
                .start-btn:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 15px 40px rgba(255, 107, 107, 0.4);
                    background: linear-gradient(135deg, #ee5a24 0%, #ff6b6b 100%);
                }
                
                .features {
                    margin-top: 3rem;
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 1.5rem;
                }
                
                .feature {
                    background: rgba(255,255,255,0.1);
                    padding: 1.5rem;
                    border-radius: 20px;
                    border: 1px solid rgba(255,255,255,0.1);
                }
                
                .feature h3 {
                    font-size: 1.5rem;
                    margin-bottom: 0.5rem;
                }
                
                .feature p {
                    opacity: 0.8;
                    font-size: 0.9rem;
                }
            </style>
        </head>
        <body>
            <div class="welcome-container">
                <h1>🧠 Trivia Quiz Challenge</h1>
                <p class="subtitle">
                    Test your knowledge with our exciting trivia questions!<br>
                    Are you ready to challenge your brain? 🚀
                </p>
                
                <a href="/quiz" class="start-btn">🎯 Start Quiz Challenge</a>
                
                <div class="features">
                    <div class="feature">
                        <h3>🎲 Multiple Questions</h3>
                        <p>Various topics to test your knowledge</p>
                    </div>
                    <div class="feature">
                        <h3>📊 Score Tracking</h3>
                        <p>Keep track of your performance</p>
                    </div>
                    <div class="feature">
                        <h3>🏆 Instant Feedback</h3>
                        <p>Get immediate results for each answer</p>
                    </div>
                </div>
            </div>
        </body>
        </html>
    `);
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).send(`
        <html>
            <head>
                <title>404 - Page Not Found</title>
                <style>
                    body { 
                        font-family: Arial, sans-serif; 
                        text-align: center; 
                        padding: 50px;
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        color: white;
                        min-height: 100vh;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        flex-direction: column;
                    }
                    h1 { font-size: 4em; margin: 0; }
                    p { font-size: 1.2em; margin: 1rem 0; }
                    a { color: #ffeb3b; text-decoration: none; font-weight: bold; }
                    a:hover { text-decoration: underline; }
                </style>
            </head>
            <body>
                <h1>404 🤔</h1>
                <p>Oops! The page you're looking for doesn't exist.</p>
                <a href="/">🏠 Go back to home</a>
            </body>
        </html>
    `);
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err.message);
    res.status(500).send(`
        <html>
            <head>
                <title>500 - Server Error</title>
                <style>
                    body { 
                        font-family: Arial, sans-serif; 
                        text-align: center; 
                        padding: 50px;
                        background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
                        color: white;
                        min-height: 100vh;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        flex-direction: column;
                    }
                    h1 { font-size: 4em; margin: 0; }
                    p { font-size: 1.2em; margin: 1rem 0; }
                    a { color: #ffeb3b; text-decoration: none; font-weight: bold; }
                    a:hover { text-decoration: underline; }
                </style>
            </head>
            <body>
                <h1>500 💥</h1>
                <p>Something went wrong on our end!</p>
                <a href="/">🏠 Go back to home</a>
            </body>
        </html>
    `);
});

// Start server
app.listen(PORT, () => {
    console.log('\n' + '='.repeat(60));
    console.log('🧠 TRIVIA QUIZ GAME STARTED');
    console.log('='.repeat(60));
    console.log(`📍 Server running on: http://localhost:${PORT}`);
    console.log('\n📋 Available Routes:');
    console.log(`   🏠 GET  / - Welcome page`);
    console.log(`   🎯 GET  /quiz - Start quiz or show current question`);
    console.log(`   📝 POST /quiz - Submit answer and get next question`);
    console.log(`   🏆 GET  /quiz/score - View final score and results`);
    console.log('\n🎮 Game Features:');
    console.log('   ✅ Session-based score tracking');
    console.log('   ✅ Interactive question flow');
    console.log('   ✅ Immediate answer feedback');
    console.log('   ✅ Final score calculation');
    console.log('   ✅ Professional UI/UX design');
    console.log('   ✅ Error handling and validation');
    console.log('='.repeat(60) + '\n');
});