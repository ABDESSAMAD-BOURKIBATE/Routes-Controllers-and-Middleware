const Question = require('../models/Question');

// In-memory session storage (for demo purposes)
const quizSessions = new Map();

class QuizController {
  // Start a new quiz session
  static async startQuiz(req, res) {
    try {
      const sessionId = Date.now().toString();
      const questions = await Question.getAllQuestions();
      
      if (!questions || questions.length === 0) {
        return res.status(404).json({ error: 'No questions available' });
      }

      // Shuffle questions for each session
      const shuffledQuestions = questions.sort(() => Math.random() - 0.5);

      quizSessions.set(sessionId, {
        questions: shuffledQuestions,
        currentQuestionIndex: 0,
        score: 0,
        answers: [],
        startTime: new Date()
      });

      res.json({
        sessionId,
        totalQuestions: shuffledQuestions.length,
        message: 'Quiz started successfully'
      });
    } catch (error) {
      console.error('Error starting quiz:', error);
      res.status(500).json({ error: 'Failed to start quiz' });
    }
  }

  // Get current question for a session
  static async getCurrentQuestion(req, res) {
    try {
      const { sessionId } = req.params;
      const session = quizSessions.get(sessionId);

      if (!session) {
        return res.status(404).json({ error: 'Quiz session not found' });
      }

      const { questions, currentQuestionIndex } = session;

      if (currentQuestionIndex >= questions.length) {
        return res.json({ 
          finished: true, 
          message: 'Quiz completed',
          finalScore: {
            score: session.score,
            total: questions.length,
            percentage: Math.round((session.score / questions.length) * 100)
          }
        });
      }

      const currentQuestion = questions[currentQuestionIndex];
      
      // Return question without the correct answer
      res.json({
        questionNumber: currentQuestionIndex + 1,
        totalQuestions: questions.length,
        question: {
          id: currentQuestion.id,
          question: currentQuestion.question,
          options: currentQuestion.options
        }
      });
    } catch (error) {
      console.error('Error getting current question:', error);
      res.status(500).json({ error: 'Failed to get question' });
    }
  }

  // Submit answer for current question
  static async submitAnswer(req, res) {
    try {
      const { sessionId } = req.params;
      const { answer } = req.body;
      const session = quizSessions.get(sessionId);

      if (!session) {
        return res.status(404).json({ error: 'Quiz session not found' });
      }

      const { questions, currentQuestionIndex } = session;

      if (currentQuestionIndex >= questions.length) {
        return res.status(400).json({ error: 'Quiz already completed' });
      }

      if (typeof answer !== 'number' || answer < 0 || answer >= 4) {
        return res.status(400).json({ error: 'Invalid answer. Answer must be 0, 1, 2, or 3' });
      }

      const currentQuestion = questions[currentQuestionIndex];
      const isCorrect = currentQuestion.correctAnswer === answer;

      // Update session
      if (isCorrect) {
        session.score++;
      }

      session.answers.push({
        questionId: currentQuestion.id,
        userAnswer: answer,
        correctAnswer: currentQuestion.correctAnswer,
        isCorrect
      });

      session.currentQuestionIndex++;

      // Check if quiz is finished
      const isFinished = session.currentQuestionIndex >= questions.length;

      res.json({
        correct: isCorrect,
        correctAnswer: currentQuestion.correctAnswer,
        explanation: `The correct answer was: ${currentQuestion.options[currentQuestion.correctAnswer]}`,
        currentScore: session.score,
        questionNumber: currentQuestionIndex + 1,
        totalQuestions: questions.length,
        finished: isFinished,
        ...(isFinished && {
          finalScore: {
            score: session.score,
            total: questions.length,
            percentage: Math.round((session.score / questions.length) * 100)
          }
        })
      });
    } catch (error) {
      console.error('Error submitting answer:', error);
      res.status(500).json({ error: 'Failed to submit answer' });
    }
  }

  // Get quiz results
  static async getResults(req, res) {
    try {
      const { sessionId } = req.params;
      const session = quizSessions.get(sessionId);

      if (!session) {
        return res.status(404).json({ error: 'Quiz session not found' });
      }

      const endTime = new Date();
      const duration = Math.round((endTime - session.startTime) / 1000); // in seconds

      res.json({
        score: session.score,
        total: session.questions.length,
        percentage: Math.round((session.score / session.questions.length) * 100),
        duration: duration,
        answers: session.answers,
        completed: session.currentQuestionIndex >= session.questions.length
      });
    } catch (error) {
      console.error('Error getting results:', error);
      res.status(500).json({ error: 'Failed to get results' });
    }
  }

  // Get a random single question (alternative approach)
  static async getRandomQuestion(req, res) {
    try {
      const question = await Question.getRandomQuestion();
      
      if (!question) {
        return res.status(404).json({ error: 'No questions available' });
      }

      // Return question without the correct answer
      res.json({
        id: question.id,
        question: question.question,
        options: question.options
      });
    } catch (error) {
      console.error('Error getting random question:', error);
      res.status(500).json({ error: 'Failed to get question' });
    }
  }

  // Check single answer (alternative approach)
  static async checkSingleAnswer(req, res) {
    try {
      const { questionId, answer } = req.body;

      if (!questionId || typeof answer !== 'number') {
        return res.status(400).json({ error: 'Question ID and answer are required' });
      }

      const result = await Question.checkAnswer(questionId, answer);
      
      if (result.error) {
        return res.status(404).json({ error: result.error });
      }

      res.json(result);
    } catch (error) {
      console.error('Error checking answer:', error);
      res.status(500).json({ error: 'Failed to check answer' });
    }
  }
}

module.exports = QuizController;