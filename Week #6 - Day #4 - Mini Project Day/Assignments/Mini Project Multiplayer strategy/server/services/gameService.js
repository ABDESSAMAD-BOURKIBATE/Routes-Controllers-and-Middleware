const { v4: uuid } = require('uuid');
const { sessions } = require('../data/store');
const {
  BOARD_SIZE,
  PLAYER_BASES,
  DEFAULT_OBSTACLES,
  isWithinBounds,
  isObstacleAt,
  areCoordsEqual,
  getAdjacentTiles
} = require('../utils/board');

function serializeSession(session) {
  return {
    id: session.id,
    createdAt: session.createdAt,
    status: session.status,
    turn: session.turn,
    winner: session.winner,
    players: {
      player1: session.players.player1
        ? {
            id: session.players.player1.userId,
            username: session.players.player1.username,
            position: session.players.player1.position,
            base: session.players.player1.base
          }
        : null,
      player2: session.players.player2
        ? {
            id: session.players.player2.userId,
            username: session.players.player2.username,
            position: session.players.player2.position,
            base: session.players.player2.base
          }
        : null
    },
    obstacles: session.obstacles,
    boardSize: BOARD_SIZE,
    history: session.history
  };
}

function requireSession(gameId) {
  const session = sessions.get(gameId);
  if (!session) {
    const error = new Error('Game session not found.');
    error.status = 404;
    throw error;
  }
  return session;
}

function createSession({ userId, username }) {
  const sessionId = uuid();

  const session = {
    id: sessionId,
    createdAt: new Date().toISOString(),
    status: 'waiting',
    turn: 'player1',
    winner: null,
    obstacles: [...DEFAULT_OBSTACLES],
    players: {
      player1: {
        userId,
        username,
        position: { ...PLAYER_BASES.player1 },
        base: { ...PLAYER_BASES.player1 }
      },
      player2: null
    },
    history: [
      {
        action: 'join',
        player: username,
        detail: 'created the session as Player 1',
        timestamp: new Date().toISOString()
      }
    ]
  };

  sessions.set(sessionId, session);
  return serializeSession(session);
}

function joinSession({ gameId, userId, username }) {
  const session = requireSession(gameId);

  if (session.status === 'completed') {
    const error = new Error('Cannot join a completed game.');
    error.status = 400;
    throw error;
  }

  if (session.players.player1 && session.players.player1.userId === userId) {
    return serializeSession(session);
  }

  if (session.players.player2 && session.players.player2.userId === userId) {
    return serializeSession(session);
  }

  if (session.players.player2) {
    const error = new Error('Game already has two players.');
    error.status = 400;
    throw error;
  }

  session.players.player2 = {
    userId,
    username,
    position: { ...PLAYER_BASES.player2 },
    base: { ...PLAYER_BASES.player2 }
  };

  session.status = 'active';
  session.history.push({
    action: 'join',
    player: username,
    detail: 'joined as Player 2',
    timestamp: new Date().toISOString()
  });

  return serializeSession(session);
}

function getSession(gameId) {
  const session = requireSession(gameId);
  return serializeSession(session);
}

function assertPlayerInSession(session, userId) {
  if (session.players.player1?.userId === userId) {
    return 'player1';
  }

  if (session.players.player2?.userId === userId) {
    return 'player2';
  }

  const error = new Error('You are not part of this game session.');
  error.status = 403;
  throw error;
}

function getOpponentKey(playerKey) {
  return playerKey === 'player1' ? 'player2' : 'player1';
}

function validateDirection(direction) {
  const allowed = ['up', 'down', 'left', 'right'];
  if (!allowed.includes(direction)) {
    const error = new Error('Invalid direction. Use up, down, left, or right.');
    error.status = 400;
    throw error;
  }
}

function translateMove(position, direction) {
  switch (direction) {
    case 'up':
      return { row: position.row - 1, col: position.col };
    case 'down':
      return { row: position.row + 1, col: position.col };
    case 'left':
      return { row: position.row, col: position.col - 1 };
    case 'right':
      return { row: position.row, col: position.col + 1 };
    default:
      return position;
  }
}

function handleAttack(session, attackerKey) {
  const opponentKey = getOpponentKey(attackerKey);
  const attacker = session.players[attackerKey];
  const opponent = session.players[opponentKey];

  if (!opponent) {
    const error = new Error('Opponent has not joined yet.');
    error.status = 400;
    throw error;
  }

  const adjacentTiles = getAdjacentTiles(attacker.position.row, attacker.position.col);
  const canAttack = adjacentTiles.some((tile) => areCoordsEqual(tile, opponent.base));

  if (!canAttack) {
    const error = new Error('You must be adjacent to the opponent base to attack.');
    error.status = 400;
    throw error;
  }

  session.status = 'completed';
  session.winner = attackerKey;
  session.history.push({
    action: 'attack',
    player: attacker.username,
    detail: 'attacked the opponent base and won the game',
    timestamp: new Date().toISOString()
  });

  return serializeSession(session);
}

function makeMove({ gameId, userId, payload }) {
  const session = requireSession(gameId);

  if (session.status === 'completed') {
    const error = new Error('The game has already concluded.');
    error.status = 400;
    throw error;
  }

  if (session.status === 'waiting') {
    const error = new Error('Waiting for an opponent to join.');
    error.status = 400;
    throw error;
  }

  const playerKey = assertPlayerInSession(session, userId);

  if (session.turn !== playerKey) {
    const error = new Error('It is not your turn.');
    error.status = 400;
    throw error;
  }

  const player = session.players[playerKey];
  const opponentKey = getOpponentKey(playerKey);
  const opponent = session.players[opponentKey];

  if (payload.action === 'attack') {
    const result = handleAttack(session, playerKey);
    return result;
  }

  const { direction } = payload;
  validateDirection(direction);

  const nextPosition = translateMove(player.position, direction);

  if (!isWithinBounds(nextPosition.row, nextPosition.col)) {
    const error = new Error('Move is out of bounds.');
    error.status = 400;
    throw error;
  }

  if (isObstacleAt(session.obstacles, nextPosition.row, nextPosition.col)) {
    const error = new Error('An obstacle blocks that tile.');
    error.status = 400;
    throw error;
  }

  if (opponent && areCoordsEqual(nextPosition, opponent.position)) {
    const error = new Error('That tile is occupied by the opponent.');
    error.status = 400;
    throw error;
  }

  player.position = nextPosition;

  session.history.push({
    action: 'move',
    player: player.username,
    detail: `moved ${direction.toUpperCase()} to (${nextPosition.row}, ${nextPosition.col})`,
    timestamp: new Date().toISOString()
  });

  if (opponent && areCoordsEqual(player.position, opponent.base)) {
    session.status = 'completed';
    session.winner = playerKey;
    session.history.push({
      action: 'capture',
      player: player.username,
      detail: 'captured the opponent base and won the game',
      timestamp: new Date().toISOString()
    });
  } else {
    session.turn = opponentKey;
  }

  return serializeSession(session);
}

module.exports = {
  createSession,
  joinSession,
  getSession,
  makeMove
};
