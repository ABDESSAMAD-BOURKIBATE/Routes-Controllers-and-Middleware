const bcrypt = require('bcrypt');
const { randomUUID } = require('crypto');

const { readUsers, writeUsers } = require('../utils/userStore');
const { createHttpError } = require('../utils/httpError');

const SALT_ROUNDS = 10;

function sanitizeUser(user) {
  const { passwordHash, ...safeUser } = user;
  return safeUser;
}

function normalizeString(value) {
  return value ? value.toString().trim() : '';
}

function normalizeIdentity(value) {
  return value ? value.toString().trim().toLowerCase() : '';
}

function validateEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}

async function register(req, res, next) {
  try {
    const firstName = normalizeString(req.body.firstName);
    const lastName = normalizeString(req.body.lastName);
    const email = normalizeIdentity(req.body.email);
    const username = normalizeIdentity(req.body.username);
    const password = normalizeString(req.body.password);

    if (!firstName || !lastName || !email || !username || !password) {
      throw createHttpError(400, 'First name, last name, email, username, and password are required.');
    }

    if (!validateEmail(email)) {
      throw createHttpError(400, 'Email format is invalid.');
    }

    if (password.length < 6) {
      throw createHttpError(400, 'Password must be at least 6 characters long.');
    }

    const users = await readUsers();

    if (users.some((user) => user.username === username)) {
      throw createHttpError(409, 'Username already exists.');
    }

    if (users.some((user) => user.email === email)) {
      throw createHttpError(409, 'Email already exists.');
    }

    const passwordCollisionChecks = await Promise.all(
      users.map((user) => bcrypt.compare(password, user.passwordHash))
    );

    if (passwordCollisionChecks.some(Boolean)) {
      throw createHttpError(409, 'Password already in use. Choose a different password.');
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    const now = new Date().toISOString();

    const newUser = {
      id: randomUUID(),
      firstName,
      lastName,
      email,
      username,
      passwordHash,
      createdAt: now,
      updatedAt: now
    };

    await writeUsers([...users, newUser]);

    res.status(201).json({
      message: 'User registered successfully.',
      user: sanitizeUser(newUser)
    });
  } catch (error) {
    next(error);
  }
}

async function login(req, res, next) {
  try {
    const usernameInput = normalizeIdentity(req.body.username);
    const password = normalizeString(req.body.password);

    if (!usernameInput || !password) {
      throw createHttpError(400, 'Username and password are required.');
    }

    const users = await readUsers();
    const matchedUser = users.find((user) => user.username === usernameInput);

    if (!matchedUser) {
      throw createHttpError(401, 'User is not registered.');
    }

    const passwordMatches = await bcrypt.compare(password, matchedUser.passwordHash);

    if (!passwordMatches) {
      throw createHttpError(401, 'Invalid username or password.');
    }

    res.json({
      message: 'Login successful.',
      user: sanitizeUser(matchedUser)
    });
  } catch (error) {
    next(error);
  }
}

async function listUsers(req, res, next) {
  try {
    const users = await readUsers();
    res.json({ users: users.map(sanitizeUser) });
  } catch (error) {
    next(error);
  }
}

async function getUser(req, res, next) {
  try {
    const { id } = req.params;
    const users = await readUsers();
    const selectedUser = users.find((user) => user.id === id);

    if (!selectedUser) {
      throw createHttpError(404, 'User not found.');
    }

    res.json({ user: sanitizeUser(selectedUser) });
  } catch (error) {
    next(error);
  }
}

async function updateUser(req, res, next) {
  try {
    const { id } = req.params;
    const payload = req.body || {};

    const users = await readUsers();
    const userIndex = users.findIndex((user) => user.id === id);

    if (userIndex === -1) {
      throw createHttpError(404, 'User not found.');
    }

    const currentUser = users[userIndex];
    const updatedUser = { ...currentUser };
    let hasChanges = false;

    if (payload.firstName !== undefined) {
      const nextFirstName = normalizeString(payload.firstName);
      if (!nextFirstName) {
        throw createHttpError(400, 'First name cannot be empty.');
      }
      updatedUser.firstName = nextFirstName;
      hasChanges = true;
    }

    if (payload.lastName !== undefined) {
      const nextLastName = normalizeString(payload.lastName);
      if (!nextLastName) {
        throw createHttpError(400, 'Last name cannot be empty.');
      }
      updatedUser.lastName = nextLastName;
      hasChanges = true;
    }

    if (payload.email !== undefined) {
      const nextEmail = normalizeIdentity(payload.email);
      if (!nextEmail) {
        throw createHttpError(400, 'Email cannot be empty.');
      }
      if (!validateEmail(nextEmail)) {
        throw createHttpError(400, 'Email format is invalid.');
      }
      const emailTaken = users.some(
        (user) => user.id !== id && user.email === nextEmail
      );
      if (emailTaken) {
        throw createHttpError(409, 'Email already exists.');
      }
      updatedUser.email = nextEmail;
      hasChanges = true;
    }

    if (payload.username !== undefined) {
      const nextUsername = normalizeIdentity(payload.username);
      if (!nextUsername) {
        throw createHttpError(400, 'Username cannot be empty.');
      }
      const usernameTaken = users.some(
        (user) => user.id !== id && user.username === nextUsername
      );
      if (usernameTaken) {
        throw createHttpError(409, 'Username already exists.');
      }
      updatedUser.username = nextUsername;
      hasChanges = true;
    }

    if (payload.password !== undefined) {
      const nextPassword = normalizeString(payload.password);
      if (!nextPassword) {
        throw createHttpError(400, 'Password cannot be empty.');
      }
      if (nextPassword.length < 6) {
        throw createHttpError(400, 'Password must be at least 6 characters long.');
      }

      const passwordCollisionChecks = await Promise.all(
        users
          .filter((user) => user.id !== id)
          .map((user) => bcrypt.compare(nextPassword, user.passwordHash))
      );

      if (passwordCollisionChecks.some(Boolean)) {
        throw createHttpError(409, 'Password already in use. Choose a different password.');
      }

      updatedUser.passwordHash = await bcrypt.hash(nextPassword, SALT_ROUNDS);
      hasChanges = true;
    }

    if (!hasChanges) {
      throw createHttpError(400, 'No valid fields provided for update.');
    }

    updatedUser.updatedAt = new Date().toISOString();
    users[userIndex] = updatedUser;
    await writeUsers(users);

    res.json({
      message: 'User updated successfully.',
      user: sanitizeUser(updatedUser)
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  register,
  login,
  listUsers,
  getUser,
  updateUser
};
