import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../model/index.js';

const SALT_ROUNDS = 10;

function sanitizeUser(userDoc) {
  const { passwordHash, __v, ...rest } = userDoc.toObject();
  return rest;
}

export async function registerUser({ email, password, role }) {
  const normalizedEmail = (email || '').toLowerCase().trim();
  if (!normalizedEmail || !password) {
    throw new Error('Email and password are required');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    throw new Error('Invalid email format');
  }
  if (password.length < 6) {
    throw new Error('Password must be at least 6 characters');
  }

  const existing = await User.findOne({ email: normalizedEmail });
  if (existing) {
    throw new Error('Email already registered');
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await User.create({ email: normalizedEmail, passwordHash, role: role === 'admin' ? 'admin' : 'member' });
  return sanitizeUser(user);
}

export async function loginUser({ email, password }) {
  const normalizedEmail = (email || '').toLowerCase().trim();
  if (!normalizedEmail || !password) {
    throw new Error('Email and password are required');
  }

  const user = await User.findOne({ email: normalizedEmail });
  if (!user) {
    throw new Error('User not found');
  }
  const matches = await bcrypt.compare(password, user.passwordHash);
  if (!matches) {
    throw new Error('Invalid credentials');
  }

  const payload = { sub: user._id.toString(), role: user.role };
  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '2h' });
  return { token, user: sanitizeUser(user) };
}

export async function getUserById(id) {
  const user = await User.findById(id);
  return user ? sanitizeUser(user) : null;
}
