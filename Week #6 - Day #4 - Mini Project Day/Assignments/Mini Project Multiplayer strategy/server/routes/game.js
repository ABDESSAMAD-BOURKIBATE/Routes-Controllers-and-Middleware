const express = require('express');
const gameController = require('../controllers/gameController');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.post('/sessions', authenticate, gameController.createSession);
router.post('/sessions/:gameId/join', authenticate, gameController.joinSession);
router.get('/sessions/:gameId', authenticate, gameController.getSession);
router.post('/sessions/:gameId/move', authenticate, gameController.makeMove);

module.exports = router;
