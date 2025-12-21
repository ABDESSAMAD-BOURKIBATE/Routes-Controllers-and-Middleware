const { v4: uuid } = require('uuid');
const { users, tokens } = require('../data/store');
const { hashPassword, verifyPassword } = require('../utils/hash');

function registerUser({ username, password }) {
  const normalizedUsername = username.trim().toLowerCase();
  if (!normalizedUsername || !password) {
    const error = new Error('Username and password are required.');
    error.status = 400;
    throw error;
  }

  if (users.has(normalizedUsername)) {
    const error = new Error('Username already exists.');
    error.status = 409;
    throw error;
  }

  const userRecord = {
    id: uuid(),
    username: normalizedUsername,
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString()
  };

  users.set(normalizedUsername, userRecord);

  return { id: userRecord.id, username: normalizedUsername };
}

function loginUser({ username, password }) {
  const normalizedUsername = username.trim().toLowerCase();
  const userRecord = users.get(normalizedUsername);

  if (!userRecord || !verifyPassword(password, userRecord.passwordHash)) {
    const error = new Error('Invalid credentials.');
    error.status = 401;
    throw error;
  }

  const token = uuid();
  tokens.set(token, { userId: userRecord.id, username: userRecord.username, issuedAt: Date.now() });

  return { token, user: { id: userRecord.id, username: userRecord.username } };
}

function getUserByToken(token) {
  if (!token || !tokens.has(token)) {
    return null;
  }

  return tokens.get(token);
}

module.exports = {
  registerUser,
  loginUser,
  getUserByToken
};
