class QuizGame {
    constructor() {
        this.sessionId = null;
        this.currentScore = 0;
        this.totalQuestions = 0;
        this.currentQuestionNumber = 0;
        this.selectedAnswer = null;
        
        this.initializeElements();
        this.attachEventListeners();
    }

    initializeElements() {
        // Screens
        this.welcomeScreen = document.getElementById('welcome-screen');
        this.quizScreen = document.getElementById('quiz-screen');
        this.resultsScreen = document.getElementById('results-screen');
        this.loadingScreen = document.getElementById('loading-screen');

        // Buttons
        this.startQuizBtn = document.getElementById('start-quiz-btn');
        this.submitAnswerBtn = document.getElementById('submit-answer-btn');
        this.nextQuestionBtn = document.getElementById('next-question-btn');
        this.restartQuizBtn = document.getElementById('restart-quiz-btn');

        // Quiz elements
        this.questionCounter = document.getElementById('question-counter');
        this.scoreDisplay = document.getElementById('score-display');
        this.progressBar = document.getElementById('progress');
        this.questionText = document.getElementById('question-text');
        this.optionsContainer = document.getElementById('options-container');
        this.feedback = document.getElementById('feedback');
        this.feedbackContent = document.getElementById('feedback-content');
        this.finalScore = document.getElementById('final-score');
        this.performanceMessage = document.getElementById('performance-message');
        this.motivationText = document.getElementById('motivation-text');
    }

    attachEventListeners() {
        this.startQuizBtn.addEventListener('click', () => this.startQuiz());
        this.submitAnswerBtn.addEventListener('click', () => this.submitAnswer());
        this.nextQuestionBtn.addEventListener('click', () => this.nextQuestion());
        this.restartQuizBtn.addEventListener('click', () => this.restartQuiz());
    }

    showScreen(screenName) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        const targetScreen = document.getElementById(`${screenName}-screen`);
        if (targetScreen) {
            targetScreen.classList.add('active');
        }
    }

    showLoading() {
        this.showScreen('loading');
    }

    async startQuiz() {
        try {
            this.showLoading();
            
            const response = await fetch('/api/quiz/start', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            const data = await response.json();

            if (response.ok) {
                this.sessionId = data.sessionId;
                this.totalQuestions = data.totalQuestions;
                this.currentScore = 0;
                this.currentQuestionNumber = 0;
                
                await this.loadCurrentQuestion();
            } else {
                throw new Error(data.error || 'Failed to start quiz');
            }
        } catch (error) {
            console.error('Error starting quiz:', error);
            alert('Failed to start quiz. Please try again.');
            this.showScreen('welcome');
        }
    }

    async loadCurrentQuestion() {
        try {
            const response = await fetch(`/api/quiz/session/${this.sessionId}/question`);
            const data = await response.json();

            if (response.ok) {
                if (data.finished) {
                    this.showResults(data.finalScore);
                } else {
                    this.displayQuestion(data);
                    this.showScreen('quiz');
                }
            } else {
                throw new Error(data.error || 'Failed to load question');
            }
        } catch (error) {
            console.error('Error loading question:', error);
            alert('Failed to load question. Please try again.');
        }
    }

    displayQuestion(questionData) {
        this.currentQuestionNumber = questionData.questionNumber;
        
        // Update header info
        this.questionCounter.textContent = `Question ${questionData.questionNumber} of ${questionData.totalQuestions}`;
        this.scoreDisplay.textContent = `Score: ${this.currentScore}`;
        if (this.motivationText) {
            this.motivationText.textContent = this.getMotivationMessage(questionData.questionNumber);
        }
        
        // Update progress bar
        const progress = (questionData.questionNumber / questionData.totalQuestions) * 100;
        this.progressBar.style.width = `${progress}%`;
        
        // Display question
        this.questionText.textContent = questionData.question.question;
        
        // Display options
        this.optionsContainer.innerHTML = '';
        questionData.question.options.forEach((option, index) => {
            const optionButton = document.createElement('button');
            optionButton.classList.add('option');
            optionButton.textContent = option;
            optionButton.dataset.index = index;
            
            optionButton.addEventListener('click', () => this.selectOption(index));
            
            this.optionsContainer.appendChild(optionButton);
        });
        
        // Reset state
        this.selectedAnswer = null;
        this.submitAnswerBtn.disabled = true;
        this.feedback.classList.add('hidden');
    }

    selectOption(index) {
        // Remove previous selection
        document.querySelectorAll('.option').forEach(opt => {
            opt.classList.remove('selected');
        });
        
        // Select new option
        const selectedOption = document.querySelector(`[data-index="${index}"]`);
        selectedOption.classList.add('selected');
        
        this.selectedAnswer = index;
        this.submitAnswerBtn.disabled = false;
    }

    async submitAnswer() {
        if (this.selectedAnswer === null) return;

        try {
            this.submitAnswerBtn.disabled = true;
            
            const response = await fetch(`/api/quiz/session/${this.sessionId}/answer`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    answer: this.selectedAnswer
                })
            });

            const data = await response.json();

            if (response.ok) {
                this.showFeedback(data);
                this.currentScore = data.currentScore;
                this.scoreDisplay.textContent = `Score: ${this.currentScore}`;
                if (this.motivationText) {
                    this.motivationText.textContent = data.correct ? 'Amazing streak! 🌟' : 'Shake it off, try again! 🔁';
                }
            } else {
                throw new Error(data.error || 'Failed to submit answer');
            }
        } catch (error) {
            console.error('Error submitting answer:', error);
            alert('Failed to submit answer. Please try again.');
            this.submitAnswerBtn.disabled = false;
        }
    }

    showFeedback(data) {
        // Highlight correct and incorrect options
        document.querySelectorAll('.option').forEach((opt, index) => {
            if (index === data.correctAnswer) {
                opt.classList.add('correct');
            } else if (index === this.selectedAnswer && !data.correct) {
                opt.classList.add('incorrect');
            }
            opt.style.pointerEvents = 'none';
        });

        // Show feedback
        this.feedbackContent.innerHTML = `
            <div class="feedback-result ${data.correct ? 'correct' : 'incorrect'}">
                <h3>${data.correct ? '✅ Correct!' : '❌ Incorrect!'}</h3>
                <p>${data.explanation}</p>
            </div>
        `;
        
        this.feedback.classList.remove('hidden');
        this.feedback.className = `feedback ${data.correct ? 'correct' : 'incorrect'}`;

        // Handle quiz completion
        if (data.finished) {
            this.nextQuestionBtn.textContent = 'View Results';
            this.nextQuestionBtn.onclick = () => this.showResults(data.finalScore);
        } else {
            this.nextQuestionBtn.textContent = 'Next Question';
            this.nextQuestionBtn.onclick = () => this.nextQuestion();
        }
    }

    async nextQuestion() {
        await this.loadCurrentQuestion();
    }

    showResults(finalScore) {
        let performanceText = '';
        let emoji = '';
        
        const percentage = finalScore.percentage;
        
        if (percentage >= 90) {
            emoji = '🏆';
            performanceText = 'Outstanding! You\'re a quiz master!';
        } else if (percentage >= 70) {
            emoji = '🎉';
            performanceText = 'Great job! Well done!';
        } else if (percentage >= 50) {
            emoji = '👍';
            performanceText = 'Good effort! Keep practicing!';
        } else {
            emoji = '📚';
            performanceText = 'Keep studying and try again!';
        }

        this.finalScore.innerHTML = `
            <div class="score-big">${finalScore.score}/${finalScore.total}</div>
            <div class="score-text">${percentage}% Correct</div>
        `;
        
        this.performanceMessage.innerHTML = `
            <div style="font-size: 2rem; margin-bottom: 10px;">${emoji}</div>
            <div>${performanceText}</div>
        `;
        
        this.showScreen('results');
    }

    restartQuiz() {
        this.sessionId = null;
        this.currentScore = 0;
        this.totalQuestions = 0;
        this.currentQuestionNumber = 0;
        this.selectedAnswer = null;
        
        if (this.motivationText) {
            this.motivationText.textContent = 'Ready for a new challenge? 🚀';
        }

        this.showScreen('welcome');
    }

    getMotivationMessage(questionNumber) {
        const messages = [
            'Focus and aim for the stars! ✨',
            'You are building momentum! 🚀',
            'Keep that curiosity alive! 🔍',
            'Every answer unlocks new knowledge! 🔓',
            'Challenge accepted—let\'s win this! 🏆'
        ];

        return messages[(questionNumber - 1) % messages.length];
    }
}

// Initialize the quiz game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new QuizGame();
});