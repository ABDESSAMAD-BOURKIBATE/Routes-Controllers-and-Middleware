const express = require('express');
const router = express.Router();

// Trivia questions database
const triviaQuestions = [
    {
        id: 1,
        question: "What is the capital of France?",
        options: ["London", "Berlin", "Paris", "Madrid"],
        correct: 2,
        category: "Geography",
        difficulty: "Easy"
    },
    {
        id: 2,
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        correct: 1,
        category: "Science",
        difficulty: "Easy"
    },
    {
        id: 3,
        question: "Who painted the Mona Lisa?",
        options: ["Van Gogh", "Picasso", "Leonardo da Vinci", "Michelangelo"],
        correct: 2,
        category: "Art",
        difficulty: "Medium"
    },
    {
        id: 4,
        question: "What is the largest ocean on Earth?",
        options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
        correct: 3,
        category: "Geography",
        difficulty: "Easy"
    },
    {
        id: 5,
        question: "In what year did World War II end?",
        options: ["1943", "1944", "1945", "1946"],
        correct: 2,
        category: "History",
        difficulty: "Medium"
    },
    {
        id: 6,
        question: "What is the chemical symbol for gold?",
        options: ["Go", "Gd", "Au", "Ag"],
        correct: 2,
        category: "Science",
        difficulty: "Medium"
    },
    {
        id: 7,
        question: "Which programming language was created by Brendan Eich?",
        options: ["Python", "JavaScript", "Java", "C++"],
        correct: 1,
        category: "Technology",
        difficulty: "Medium"
    },
    {
        id: 8,
        question: "What is the smallest country in the world?",
        options: ["Monaco", "Nauru", "Vatican City", "San Marino"],
        correct: 2,
        category: "Geography",
        difficulty: "Hard"
    },
    {
        id: 9,
        question: "Who wrote the novel '1984'?",
        options: ["Aldous Huxley", "George Orwell", "Ray Bradbury", "H.G. Wells"],
        correct: 1,
        category: "Literature",
        difficulty: "Medium"
    },
    {
        id: 10,
        question: "What is the speed of light in vacuum?",
        options: ["299,792,458 m/s", "300,000,000 m/s", "299,800,000 m/s", "298,000,000 m/s"],
        correct: 0,
        category: "Science",
        difficulty: "Hard"
    }
];

// Initialize quiz session
function initializeQuiz(session) {
    session.quiz = {
        currentQuestion: 0,
        score: 0,
        answers: [],
        startTime: new Date(),
        questions: [...triviaQuestions] // Copy questions array
    };
}

// GET /quiz - Start quiz or show current question
router.get('/', (req, res) => {
    // Initialize quiz if not started
    if (!req.session.quiz) {
        initializeQuiz(req.session);
    }

    const quiz = req.session.quiz;
    const currentIndex = quiz.currentQuestion;

    // Check if quiz is finished
    if (currentIndex >= quiz.questions.length) {
        return res.redirect('/quiz/score');
    }

    const currentQuestion = quiz.questions[currentIndex];
    const progress = Math.round(((currentIndex + 1) / quiz.questions.length) * 100);

    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>🧠 Trivia Quiz - Question ${currentIndex + 1}</title>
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
                    padding: 20px;
                }
                
                .quiz-container {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(20px);
                    padding: 3rem;
                    border-radius: 30px;
                    box-shadow: 0 25px 50px rgba(0,0,0,0.2);
                    border: 1px solid rgba(255,255,255,0.1);
                    max-width: 800px;
                    width: 100%;
                    animation: slideIn 0.6s ease-out;
                }
                
                @keyframes slideIn {
                    from {
                        opacity: 0;
                        transform: translateY(30px) scale(0.95);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                }
                
                .quiz-header {
                    text-align: center;
                    margin-bottom: 2rem;
                }
                
                .quiz-title {
                    font-size: 2.5rem;
                    margin-bottom: 1rem;
                    text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
                }
                
                .progress-container {
                    background: rgba(255,255,255,0.2);
                    border-radius: 20px;
                    padding: 5px;
                    margin-bottom: 1rem;
                }
                
                .progress-bar {
                    background: linear-gradient(90deg, #ff6b6b 0%, #ee5a24 100%);
                    height: 15px;
                    border-radius: 15px;
                    width: ${progress}%;
                    transition: width 0.8s ease;
                    box-shadow: 0 4px 15px rgba(255,107,107,0.3);
                }
                
                .progress-text {
                    font-size: 1rem;
                    margin-top: 0.5rem;
                    opacity: 0.9;
                }
                
                .question-info {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 1.5rem;
                    font-size: 0.9rem;
                    opacity: 0.8;
                }
                
                .question-card {
                    background: rgba(255,255,255,0.1);
                    padding: 2rem;
                    border-radius: 20px;
                    border: 1px solid rgba(255,255,255,0.1);
                    margin-bottom: 2rem;
                }
                
                .question-text {
                    font-size: 1.5rem;
                    line-height: 1.4;
                    text-align: center;
                    margin-bottom: 1.5rem;
                    font-weight: 500;
                }
                
                .options-container {
                    display: grid;
                    gap: 1rem;
                }
                
                .option {
                    background: rgba(255,255,255,0.1);
                    border: 2px solid rgba(255,255,255,0.2);
                    padding: 1rem 1.5rem;
                    border-radius: 15px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    text-align: left;
                    font-size: 1.1rem;
                    display: flex;
                    align-items: center;
                }
                
                .option:hover {
                    background: rgba(255,255,255,0.2);
                    border-color: rgba(255,255,255,0.4);
                    transform: translateX(10px);
                }
                
                .option-letter {
                    background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
                    color: white;
                    width: 35px;
                    height: 35px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: bold;
                    margin-right: 1rem;
                    font-size: 1rem;
                }
                
                .submit-container {
                    text-align: center;
                    margin-top: 2rem;
                }
                
                .submit-btn {
                    background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
                    color: white;
                    padding: 15px 40px;
                    border: none;
                    border-radius: 50px;
                    font-size: 1.2rem;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    box-shadow: 0 10px 30px rgba(255,107,107,0.3);
                }
                
                .submit-btn:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 15px 40px rgba(255,107,107,0.4);
                }
                
                .submit-btn:disabled {
                    opacity: 0.5;
                    cursor: not-allowed;
                    transform: none;
                }
                
                .stats {
                    display: flex;
                    justify-content: space-around;
                    margin-top: 1.5rem;
                    padding-top: 1.5rem;
                    border-top: 1px solid rgba(255,255,255,0.2);
                }
                
                .stat {
                    text-align: center;
                }
                
                .stat-number {
                    font-size: 1.5rem;
                    font-weight: bold;
                    color: #ff6b6b;
                }
                
                .stat-label {
                    font-size: 0.9rem;
                    opacity: 0.8;
                    margin-top: 0.3rem;
                }
                
                input[type="radio"] {
                    display: none;
                }
                
                input[type="radio"]:checked + .option {
                    background: linear-gradient(135deg, rgba(255,107,107,0.3) 0%, rgba(238,90,36,0.3) 100%);
                    border-color: #ff6b6b;
                    transform: translateX(10px) scale(1.02);
                }
                
                @media (max-width: 768px) {
                    .quiz-container {
                        padding: 2rem;
                        margin: 10px;
                    }
                    
                    .quiz-title {
                        font-size: 2rem;
                    }
                    
                    .question-text {
                        font-size: 1.3rem;
                    }
                    
                    .option {
                        padding: 0.8rem 1rem;
                        font-size: 1rem;
                    }
                    
                    .stats {
                        flex-direction: column;
                        gap: 1rem;
                    }
                }
            </style>
        </head>
        <body>
            <div class="quiz-container">
                <div class="quiz-header">
                    <h1 class="quiz-title">🧠 Trivia Quiz Challenge</h1>
                    
                    <div class="progress-container">
                        <div class="progress-bar"></div>
                    </div>
                    <div class="progress-text">
                        Question ${currentIndex + 1} of ${quiz.questions.length} (${progress}% Complete)
                    </div>
                </div>
                
                <div class="question-info">
                    <span>📚 Category: ${currentQuestion.category}</span>
                    <span>🎯 Difficulty: ${currentQuestion.difficulty}</span>
                </div>
                
                <div class="question-card">
                    <div class="question-text">${currentQuestion.question}</div>
                </div>
                
                <form method="POST" action="/quiz" id="quizForm">
                    <div class="options-container">
                        ${currentQuestion.options.map((option, index) => `
                            <input type="radio" id="option${index}" name="answer" value="${index}" required>
                            <label for="option${index}" class="option">
                                <div class="option-letter">${String.fromCharCode(65 + index)}</div>
                                <span>${option}</span>
                            </label>
                        `).join('')}
                    </div>
                    
                    <div class="submit-container">
                        <button type="submit" class="submit-btn" id="submitBtn" disabled>
                            🎯 Submit Answer
                        </button>
                    </div>
                </form>
                
                <div class="stats">
                    <div class="stat">
                        <div class="stat-number">${quiz.score}</div>
                        <div class="stat-label">Current Score</div>
                    </div>
                    <div class="stat">
                        <div class="stat-number">${currentIndex}</div>
                        <div class="stat-label">Questions Answered</div>
                    </div>
                    <div class="stat">
                        <div class="stat-number">${quiz.questions.length - currentIndex - 1}</div>
                        <div class="stat-label">Questions Remaining</div>
                    </div>
                </div>
            </div>
            
            <script>
                // Enable submit button when an option is selected
                const radioButtons = document.querySelectorAll('input[type="radio"]');
                const submitBtn = document.getElementById('submitBtn');
                
                radioButtons.forEach(radio => {
                    radio.addEventListener('change', () => {
                        submitBtn.disabled = false;
                        submitBtn.textContent = '🚀 Submit Answer';
                    });
                });
                
                // Form submission handler
                document.getElementById('quizForm').addEventListener('submit', (e) => {
                    submitBtn.disabled = true;
                    submitBtn.textContent = '⏳ Processing...';
                });
                
                // Auto-scroll to top
                window.scrollTo(0, 0);
            </script>
        </body>
        </html>
    `);
});

// POST /quiz - Submit answer and move to next question
router.post('/', (req, res) => {
    if (!req.session.quiz) {
        return res.redirect('/quiz');
    }

    const quiz = req.session.quiz;
    const currentIndex = quiz.currentQuestion;
    const selectedAnswer = parseInt(req.body.answer);

    // Validate answer
    if (isNaN(selectedAnswer) || selectedAnswer < 0 || selectedAnswer >= 4) {
        return res.status(400).send(`
            <html>
                <head>
                    <title>❌ Invalid Answer</title>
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
                    <h1>❌ Invalid Answer</h1>
                    <p>Please select a valid option!</p>
                    <a href="/quiz">🔄 Try Again</a>
                </body>
            </html>
        `);
    }

    const currentQuestion = quiz.questions[currentIndex];
    const isCorrect = selectedAnswer === currentQuestion.correct;

    // Save answer
    quiz.answers.push({
        questionId: currentQuestion.id,
        question: currentQuestion.question,
        selectedAnswer: selectedAnswer,
        correctAnswer: currentQuestion.correct,
        isCorrect: isCorrect,
        selectedText: currentQuestion.options[selectedAnswer],
        correctText: currentQuestion.options[currentQuestion.correct],
        category: currentQuestion.category,
        difficulty: currentQuestion.difficulty
    });

    // Update score
    if (isCorrect) {
        const points = currentQuestion.difficulty === 'Easy' ? 1 : 
                      currentQuestion.difficulty === 'Medium' ? 2 : 3;
        quiz.score += points;
    }

    // Move to next question
    quiz.currentQuestion++;

    // Show feedback page
    const nextQuestionExists = quiz.currentQuestion < quiz.questions.length;
    
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>🎯 Answer Feedback</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, ${isCorrect ? '#4CAF50, #45a049' : '#f44336, #d32f2f'});
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    padding: 20px;
                }
                
                .feedback-container {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(20px);
                    padding: 3rem;
                    border-radius: 30px;
                    box-shadow: 0 25px 50px rgba(0,0,0,0.2);
                    border: 1px solid rgba(255,255,255,0.1);
                    max-width: 700px;
                    width: 100%;
                    text-align: center;
                    animation: bounceIn 0.6s ease-out;
                }
                
                @keyframes bounceIn {
                    0% {
                        opacity: 0;
                        transform: scale(0.3);
                    }
                    50% {
                        opacity: 1;
                        transform: scale(1.05);
                    }
                    70% {
                        transform: scale(0.9);
                    }
                    100% {
                        opacity: 1;
                        transform: scale(1);
                    }
                }
                
                .result-icon {
                    font-size: 5rem;
                    margin-bottom: 1rem;
                    animation: ${isCorrect ? 'bounce' : 'shake'} 0.8s ease-in-out;
                }
                
                @keyframes bounce {
                    0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
                    40% { transform: translateY(-20px); }
                    60% { transform: translateY(-10px); }
                }
                
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
                    20%, 40%, 60%, 80% { transform: translateX(5px); }
                }
                
                .result-title {
                    font-size: 2.5rem;
                    margin-bottom: 1rem;
                    font-weight: bold;
                }
                
                .question-review {
                    background: rgba(255,255,255,0.1);
                    padding: 1.5rem;
                    border-radius: 20px;
                    margin: 2rem 0;
                    border: 1px solid rgba(255,255,255,0.1);
                }
                
                .question-text {
                    font-size: 1.3rem;
                    margin-bottom: 1.5rem;
                    line-height: 1.4;
                }
                
                .answer-comparison {
                    display: grid;
                    gap: 1rem;
                    margin: 1.5rem 0;
                }
                
                .answer-item {
                    padding: 1rem;
                    border-radius: 15px;
                    border: 2px solid;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                }
                
                .your-answer {
                    background: rgba(${isCorrect ? '76,175,80' : '244,67,54'}, 0.2);
                    border-color: ${isCorrect ? '#4CAF50' : '#f44336'};
                }
                
                .correct-answer {
                    background: rgba(76,175,80, 0.2);
                    border-color: #4CAF50;
                    ${selectedAnswer === currentQuestion.correct ? 'display: none;' : ''}
                }
                
                .answer-label {
                    font-weight: bold;
                    font-size: 0.9rem;
                    opacity: 0.8;
                }
                
                .answer-text {
                    font-size: 1.1rem;
                }
                
                .score-update {
                    background: rgba(255,255,255,0.1);
                    padding: 1.5rem;
                    border-radius: 20px;
                    margin: 2rem 0;
                    border: 1px solid rgba(255,255,255,0.1);
                }
                
                .score-info {
                    display: flex;
                    justify-content: space-around;
                    flex-wrap: wrap;
                    gap: 1rem;
                }
                
                .score-item {
                    text-align: center;
                }
                
                .score-number {
                    font-size: 2rem;
                    font-weight: bold;
                    color: #ffeb3b;
                }
                
                .score-label {
                    font-size: 0.9rem;
                    opacity: 0.8;
                    margin-top: 0.3rem;
                }
                
                .continue-btn {
                    background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
                    color: white;
                    padding: 18px 40px;
                    border: none;
                    border-radius: 50px;
                    font-size: 1.3rem;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    text-decoration: none;
                    display: inline-block;
                    margin: 1rem 0.5rem;
                    box-shadow: 0 10px 30px rgba(255,107,107,0.3);
                }
                
                .continue-btn:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 15px 40px rgba(255,107,107,0.4);
                }
                
                .continue-btn.secondary {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    box-shadow: 0 10px 30px rgba(102,126,234,0.3);
                }
                
                .continue-btn.secondary:hover {
                    box-shadow: 0 15px 40px rgba(102,126,234,0.4);
                }
                
                @media (max-width: 768px) {
                    .feedback-container {
                        padding: 2rem;
                        margin: 10px;
                    }
                    
                    .result-icon {
                        font-size: 4rem;
                    }
                    
                    .result-title {
                        font-size: 2rem;
                    }
                    
                    .question-text {
                        font-size: 1.1rem;
                    }
                    
                    .continue-btn {
                        padding: 15px 30px;
                        font-size: 1.1rem;
                        margin: 0.5rem 0.25rem;
                    }
                    
                    .score-info {
                        flex-direction: column;
                        gap: 0.5rem;
                    }
                }
            </style>
        </head>
        <body>
            <div class="feedback-container">
                <div class="result-icon">${isCorrect ? '✅' : '❌'}</div>
                <h1 class="result-title">${isCorrect ? 'Correct!' : 'Incorrect!'}</h1>
                
                <div class="question-review">
                    <div class="question-text">${currentQuestion.question}</div>
                    
                    <div class="answer-comparison">
                        <div class="answer-item your-answer">
                            <div>
                                <div class="answer-label">Your Answer:</div>
                                <div class="answer-text">${currentQuestion.options[selectedAnswer]}</div>
                            </div>
                            <div>${isCorrect ? '✅' : '❌'}</div>
                        </div>
                        
                        ${selectedAnswer !== currentQuestion.correct ? `
                            <div class="answer-item correct-answer">
                                <div>
                                    <div class="answer-label">Correct Answer:</div>
                                    <div class="answer-text">${currentQuestion.options[currentQuestion.correct]}</div>
                                </div>
                                <div>✅</div>
                            </div>
                        ` : ''}
                    </div>
                </div>
                
                <div class="score-update">
                    <div class="score-info">
                        <div class="score-item">
                            <div class="score-number">${isCorrect ? '+' + (currentQuestion.difficulty === 'Easy' ? 1 : currentQuestion.difficulty === 'Medium' ? 2 : 3) : '+0'}</div>
                            <div class="score-label">Points Earned</div>
                        </div>
                        <div class="score-item">
                            <div class="score-number">${quiz.score}</div>
                            <div class="score-label">Total Score</div>
                        </div>
                        <div class="score-item">
                            <div class="score-number">${quiz.currentQuestion}/${quiz.questions.length}</div>
                            <div class="score-label">Progress</div>
                        </div>
                    </div>
                </div>
                
                <div style="margin-top: 2rem;">
                    ${nextQuestionExists ? 
                        '<a href="/quiz" class="continue-btn">🚀 Next Question</a>' : 
                        '<a href="/quiz/score" class="continue-btn">🏆 View Final Score</a>'
                    }
                    <a href="/quiz/score" class="continue-btn secondary">📊 View Results</a>
                </div>
            </div>
            
            <script>
                // Auto-redirect after 5 seconds if user doesn't click
                setTimeout(() => {
                    if (${nextQuestionExists}) {
                        window.location.href = '/quiz';
                    } else {
                        window.location.href = '/quiz/score';
                    }
                }, 8000);
                
                // Countdown display
                let countdown = 8;
                const countdownInterval = setInterval(() => {
                    countdown--;
                    if (countdown <= 0) {
                        clearInterval(countdownInterval);
                    }
                }, 1000);
            </script>
        </body>
        </html>
    `);
});

// GET /quiz/score - Show final results
router.get('/score', (req, res) => {
    if (!req.session.quiz) {
        return res.redirect('/quiz');
    }

    const quiz = req.session.quiz;
    const totalQuestions = quiz.questions.length;
    const correctAnswers = quiz.answers.filter(answer => answer.isCorrect).length;
    const percentage = Math.round((correctAnswers / totalQuestions) * 100);
    const endTime = new Date();
    const timeTaken = Math.round((endTime - quiz.startTime) / 1000);
    const minutes = Math.floor(timeTaken / 60);
    const seconds = timeTaken % 60;

    // Calculate performance grade
    let grade, message, emoji;
    if (percentage >= 90) {
        grade = 'A+';
        message = 'Outstanding! You\'re a trivia master! 🌟';
        emoji = '🏆';
    } else if (percentage >= 80) {
        grade = 'A';
        message = 'Excellent work! You really know your stuff! 🎯';
        emoji = '🥇';
    } else if (percentage >= 70) {
        grade = 'B';
        message = 'Great job! You did very well! 👏';
        emoji = '🥈';
    } else if (percentage >= 60) {
        grade = 'C';
        message = 'Good effort! Keep learning and improving! 📚';
        emoji = '🥉';
    } else {
        grade = 'D';
        message = 'Keep studying and try again! Practice makes perfect! 💪';
        emoji = '📖';
    }

    // Category performance
    const categories = {};
    quiz.answers.forEach(answer => {
        if (!categories[answer.category]) {
            categories[answer.category] = { correct: 0, total: 0 };
        }
        categories[answer.category].total++;
        if (answer.isCorrect) {
            categories[answer.category].correct++;
        }
    });

    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>🏆 Quiz Results - Final Score</title>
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
                    color: white;
                    padding: 20px;
                }
                
                .results-container {
                    max-width: 1000px;
                    margin: 0 auto;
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
                
                .header-section {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(20px);
                    padding: 3rem;
                    border-radius: 30px;
                    box-shadow: 0 25px 50px rgba(0,0,0,0.2);
                    border: 1px solid rgba(255,255,255,0.1);
                    text-align: center;
                    margin-bottom: 2rem;
                }
                
                .grade-display {
                    font-size: 6rem;
                    margin-bottom: 1rem;
                    animation: bounce 1s ease-in-out;
                }
                
                @keyframes bounce {
                    0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
                    40% { transform: translateY(-20px); }
                    60% { transform: translateY(-10px); }
                }
                
                .results-title {
                    font-size: 3rem;
                    margin-bottom: 1rem;
                    text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
                }
                
                .grade-text {
                    font-size: 4rem;
                    font-weight: bold;
                    color: #ffeb3b;
                    margin: 1rem 0;
                    text-shadow: 3px 3px 6px rgba(0,0,0,0.4);
                }
                
                .message {
                    font-size: 1.3rem;
                    opacity: 0.9;
                    line-height: 1.6;
                    margin-bottom: 2rem;
                }
                
                .stats-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 2rem;
                    margin: 2rem 0;
                }
                
                .stat-card {
                    background: rgba(255,255,255,0.1);
                    backdrop-filter: blur(20px);
                    padding: 2rem;
                    border-radius: 20px;
                    box-shadow: 0 15px 35px rgba(0,0,0,0.1);
                    border: 1px solid rgba(255,255,255,0.1);
                    text-align: center;
                    transition: transform 0.3s ease;
                }
                
                .stat-card:hover {
                    transform: translateY(-5px);
                }
                
                .stat-icon {
                    font-size: 2.5rem;
                    margin-bottom: 1rem;
                }
                
                .stat-number {
                    font-size: 2.5rem;
                    font-weight: bold;
                    color: #ff6b6b;
                    margin-bottom: 0.5rem;
                }
                
                .stat-label {
                    font-size: 1rem;
                    opacity: 0.8;
                }
                
                .detailed-results {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(20px);
                    padding: 2rem;
                    border-radius: 30px;
                    box-shadow: 0 25px 50px rgba(0,0,0,0.2);
                    border: 1px solid rgba(255,255,255,0.1);
                    margin: 2rem 0;
                }
                
                .section-title {
                    font-size: 1.8rem;
                    margin-bottom: 1.5rem;
                    text-align: center;
                    color: #ffeb3b;
                }
                
                .category-performance {
                    display: grid;
                    gap: 1rem;
                    margin-bottom: 2rem;
                }
                
                .category-item {
                    background: rgba(255,255,255,0.1);
                    padding: 1rem;
                    border-radius: 15px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    border: 1px solid rgba(255,255,255,0.1);
                }
                
                .category-score {
                    font-weight: bold;
                    color: #ff6b6b;
                }
                
                .questions-review {
                    display: grid;
                    gap: 1rem;
                }
                
                .question-item {
                    background: rgba(255,255,255,0.1);
                    padding: 1.5rem;
                    border-radius: 15px;
                    border-left: 5px solid;
                    border-left-color: ${isCorrect ? '#4CAF50' : '#f44336'};
                }
                
                .question-item.correct {
                    border-left-color: #4CAF50;
                }
                
                .question-item.incorrect {
                    border-left-color: #f44336;
                }
                
                .question-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 1rem;
                    flex-wrap: wrap;
                    gap: 0.5rem;
                }
                
                .question-number {
                    font-weight: bold;
                    color: #ffeb3b;
                }
                
                .question-result {
                    font-size: 1.5rem;
                }
                
                .question-text {
                    font-size: 1.1rem;
                    margin-bottom: 1rem;
                    line-height: 1.4;
                }
                
                .answer-details {
                    display: grid;
                    gap: 0.5rem;
                    font-size: 0.9rem;
                    opacity: 0.9;
                }
                
                .answer-line {
                    padding: 0.5rem;
                    border-radius: 8px;
                    background: rgba(255,255,255,0.05);
                }
                
                .correct-answer {
                    color: #4CAF50;
                }
                
                .incorrect-answer {
                    color: #f44336;
                }
                
                .actions {
                    display: flex;
                    justify-content: center;
                    gap: 1rem;
                    margin-top: 3rem;
                    flex-wrap: wrap;
                }
                
                .action-btn {
                    background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
                    color: white;
                    padding: 18px 40px;
                    border: none;
                    border-radius: 50px;
                    font-size: 1.2rem;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    text-decoration: none;
                    display: inline-block;
                    box-shadow: 0 10px 30px rgba(255,107,107,0.3);
                }
                
                .action-btn:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 15px 40px rgba(255,107,107,0.4);
                }
                
                .action-btn.secondary {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    box-shadow: 0 10px 30px rgba(102,126,234,0.3);
                }
                
                .action-btn.secondary:hover {
                    box-shadow: 0 15px 40px rgba(102,126,234,0.4);
                }
                
                @media (max-width: 768px) {
                    .results-container {
                        margin: 10px;
                    }
                    
                    .header-section {
                        padding: 2rem;
                    }
                    
                    .grade-display {
                        font-size: 4rem;
                    }
                    
                    .results-title {
                        font-size: 2rem;
                    }
                    
                    .grade-text {
                        font-size: 3rem;
                    }
                    
                    .stats-grid {
                        grid-template-columns: repeat(2, 1fr);
                        gap: 1rem;
                    }
                    
                    .stat-card {
                        padding: 1.5rem;
                    }
                    
                    .action-btn {
                        padding: 15px 30px;
                        font-size: 1rem;
                    }
                    
                    .question-header {
                        flex-direction: column;
                        align-items: flex-start;
                    }
                }
            </style>
        </head>
        <body>
            <div class="results-container">
                <div class="header-section">
                    <div class="grade-display">${emoji}</div>
                    <h1 class="results-title">🏆 Quiz Complete!</h1>
                    <div class="grade-text">Grade: ${grade}</div>
                    <p class="message">${message}</p>
                    
                    <div class="stats-grid">
                        <div class="stat-card">
                            <div class="stat-icon">🎯</div>
                            <div class="stat-number">${correctAnswers}/${totalQuestions}</div>
                            <div class="stat-label">Correct Answers</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-icon">📊</div>
                            <div class="stat-number">${percentage}%</div>
                            <div class="stat-label">Accuracy</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-icon">⚡</div>
                            <div class="stat-number">${quiz.score}</div>
                            <div class="stat-label">Total Points</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-icon">⏱️</div>
                            <div class="stat-number">${minutes}:${seconds.toString().padStart(2, '0')}</div>
                            <div class="stat-label">Time Taken</div>
                        </div>
                    </div>
                </div>
                
                <div class="detailed-results">
                    <h2 class="section-title">📈 Category Performance</h2>
                    <div class="category-performance">
                        ${Object.entries(categories).map(([category, stats]) => `
                            <div class="category-item">
                                <span>📚 ${category}</span>
                                <span class="category-score">${stats.correct}/${stats.total} (${Math.round((stats.correct/stats.total)*100)}%)</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="detailed-results">
                    <h2 class="section-title">📝 Question Review</h2>
                    <div class="questions-review">
                        ${quiz.answers.map((answer, index) => `
                            <div class="question-item ${answer.isCorrect ? 'correct' : 'incorrect'}">
                                <div class="question-header">
                                    <span class="question-number">Question ${index + 1}</span>
                                    <span class="question-result">${answer.isCorrect ? '✅' : '❌'}</span>
                                </div>
                                <div class="question-text">${answer.question}</div>
                                <div class="answer-details">
                                    <div class="answer-line">
                                        <strong>Your Answer:</strong> 
                                        <span class="${answer.isCorrect ? 'correct-answer' : 'incorrect-answer'}">
                                            ${answer.selectedText}
                                        </span>
                                    </div>
                                    ${!answer.isCorrect ? `
                                        <div class="answer-line">
                                            <strong>Correct Answer:</strong> 
                                            <span class="correct-answer">${answer.correctText}</span>
                                        </div>
                                    ` : ''}
                                    <div class="answer-line">
                                        <strong>Category:</strong> ${answer.category} | 
                                        <strong>Difficulty:</strong> ${answer.difficulty}
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="actions">
                    <button onclick="restartQuiz()" class="action-btn">🔄 Take Quiz Again</button>
                    <a href="/" class="action-btn secondary">🏠 Back to Home</a>
                    <button onclick="shareResults()" class="action-btn secondary">📤 Share Results</button>
                </div>
            </div>
            
            <script>
                function restartQuiz() {
                    if (confirm('Are you sure you want to start a new quiz? This will reset your current progress.')) {
                        fetch('/quiz/restart', { method: 'POST' })
                            .then(() => {
                                window.location.href = '/quiz';
                            })
                            .catch(() => {
                                // Fallback
                                window.location.href = '/quiz';
                            });
                    }
                }
                
                function shareResults() {
                    const text = \`🧠 I just completed the Trivia Quiz Challenge!\\n\\n🏆 Grade: ${grade}\\n🎯 Score: ${correctAnswers}/${totalQuestions} (${percentage}%)\\n⚡ Points: ${quiz.score}\\n⏱️ Time: ${minutes}:${seconds.toString().padStart(2, '0')}\\n\\nCan you beat my score? Try it now!\`;
                    
                    if (navigator.share) {
                        navigator.share({
                            title: 'My Trivia Quiz Results',
                            text: text,
                            url: window.location.origin
                        });
                    } else {
                        navigator.clipboard.writeText(text).then(() => {
                            alert('Results copied to clipboard! Share with your friends! 📋');
                        });
                    }
                }
                
                // Auto-scroll to top
                window.scrollTo(0, 0);
                
                // Confetti effect for high scores
                if (${percentage} >= 80) {
                    // Simple confetti effect
                    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff'];
                    for (let i = 0; i < 50; i++) {
                        setTimeout(() => {
                            const confetti = document.createElement('div');
                            confetti.style.position = 'fixed';
                            confetti.style.left = Math.random() * 100 + 'vw';
                            confetti.style.top = '-10px';
                            confetti.style.width = '10px';
                            confetti.style.height = '10px';
                            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                            confetti.style.zIndex = '9999';
                            confetti.style.borderRadius = '50%';
                            confetti.style.pointerEvents = 'none';
                            confetti.style.animation = 'fall 3s linear forwards';
                            document.body.appendChild(confetti);
                            
                            setTimeout(() => {
                                confetti.remove();
                            }, 3000);
                        }, Math.random() * 2000);
                    }
                }
                
                // Add CSS for confetti animation
                const style = document.createElement('style');
                style.textContent = \`
                    @keyframes fall {
                        to {
                            transform: translateY(100vh) rotate(360deg);
                        }
                    }
                \`;
                document.head.appendChild(style);
            </script>
        </body>
        </html>
    `);
});

// POST /quiz/restart - Reset quiz session
router.post('/restart', (req, res) => {
    if (req.session.quiz) {
        delete req.session.quiz;
    }
    res.redirect('/quiz');
});

module.exports = router;