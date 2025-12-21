const BOARD_SIZE = 10;
const PLAYER_BASES = {
  player1: { row: 0, col: 0 },
  player2: { row: BOARD_SIZE - 1, col: BOARD_SIZE - 1 }
};

const DEFAULT_OBSTACLES = [
  { row: 3, col: 3 },
  { row: 3, col: 4 },
  { row: 4, col: 3 },
  { row: 6, col: 6 },
  { row: 5, col: 7 },
  { row: 7, col: 5 },
  { row: 2, col: 7 },
  { row: 7, col: 2 }
];

function createEmptyBoard() {
  return Array.from({ length: BOARD_SIZE }, () => Array.from({ length: BOARD_SIZE }, () => null));
}

function isWithinBounds(row, col) {
  return row >= 0 && row < BOARD_SIZE && col >= 0 && col < BOARD_SIZE;
}

function isObstacleAt(obstacles, row, col) {
  return obstacles.some((obstacle) => obstacle.row === row && obstacle.col === col);
}

function areCoordsEqual(a, b) {
  return a.row === b.row && a.col === b.col;
}

function getAdjacentTiles(row, col) {
  return [
    { row: row - 1, col },
    { row: row + 1, col },
    { row, col: col - 1 },
    { row, col: col + 1 }
  ];
}

module.exports = {
  BOARD_SIZE,
  PLAYER_BASES,
  DEFAULT_OBSTACLES,
  createEmptyBoard,
  isWithinBounds,
  isObstacleAt,
  areCoordsEqual,
  getAdjacentTiles
};
