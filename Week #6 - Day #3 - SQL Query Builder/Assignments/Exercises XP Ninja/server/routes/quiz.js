const express = require('express');
const QuizController = require('../controllers/quizController');

const router = express.Router();

// Quiz session routes
router.post('/start', QuizController.startQuiz);
router.get('/session/:sessionId/question', QuizController.getCurrentQuestion);
router.post('/session/:sessionId/answer', QuizController.submitAnswer);
router.get('/session/:sessionId/results', QuizController.getResults);

// Single question routes (alternative approach)
router.get('/question/random', QuizController.getRandomQuestion);
router.post('/answer/check', QuizController.checkSingleAnswer);

module.exports = router;