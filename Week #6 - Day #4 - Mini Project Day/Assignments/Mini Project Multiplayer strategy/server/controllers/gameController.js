const gameService = require('../services/gameService');

async function createSession(req, res, next) {
  try {
    const session = gameService.createSession({ userId: req.user.userId, username: req.user.username });
    res.status(201).json(session);
  } catch (error) {
    next(error);
  }
}

async function joinSession(req, res, next) {
  try {
    const { gameId } = req.params;
    const session = gameService.joinSession({ gameId, userId: req.user.userId, username: req.user.username });
    res.json(session);
  } catch (error) {
    next(error);
  }
}

async function getSession(req, res, next) {
  try {
    const { gameId } = req.params;
    const session = gameService.getSession(gameId);
    res.json(session);
  } catch (error) {
    next(error);
  }
}

async function makeMove(req, res, next) {
  try {
    const { gameId } = req.params;
    const session = gameService.makeMove({ gameId, userId: req.user.userId, payload: req.body });
    res.json(session);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createSession,
  joinSession,
  getSession,
  makeMove
};
