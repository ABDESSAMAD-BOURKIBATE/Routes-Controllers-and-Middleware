const authService = require('../services/authService');

async function register(req, res, next) {
  try {
    const { username, password } = req.body;
    const user = authService.registerUser({ username, password });
    res.status(201).json({ message: 'Registration successful.', user });
  } catch (error) {
    next(error);
  }
}

async function login(req, res, next) {
  try {
    const { username, password } = req.body;
    const result = authService.loginUser({ username, password });
    res.json({ message: 'Login successful.', ...result });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  register,
  login
};
