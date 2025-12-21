const fs = require('fs/promises');
const path = require('path');

const { createHttpError } = require('./httpError');

const DATA_DIR = path.join(__dirname, '..', 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

async function ensureStore() {
  await fs.mkdir(DATA_DIR, { recursive: true });

  try {
    await fs.access(USERS_FILE);
  } catch (error) {
    await fs.writeFile(USERS_FILE, '[]\n', 'utf8');
  }
}

async function readUsers() {
  await ensureStore();

  try {
    const raw = await fs.readFile(USERS_FILE, 'utf8');
    const parsed = raw.trim().length ? JSON.parse(raw) : [];

    if (!Array.isArray(parsed)) {
      throw new Error('Invalid user store format');
    }

    return parsed;
  } catch (error) {
    throw createHttpError(500, 'Failed to read user store', { cause: error.message });
  }
}

async function writeUsers(users) {
  await ensureStore();

  try {
    const payload = `${JSON.stringify(users, null, 2)}\n`;
    await fs.writeFile(USERS_FILE, payload, 'utf8');
  } catch (error) {
    throw createHttpError(500, 'Failed to write user store', { cause: error.message });
  }
}

module.exports = {
  readUsers,
  writeUsers
};
