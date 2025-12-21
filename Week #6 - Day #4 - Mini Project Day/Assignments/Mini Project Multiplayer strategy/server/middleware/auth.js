const { getUserByToken } = require('../services/authService');

function authenticate(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.replace('Bearer ', '').trim();

  const sessionUser = getUserByToken(token);

  if (!sessionUser) {
    return res.status(401).json({ error: 'Unauthorized. Provide a valid token.' });
  }

  req.user = sessionUser;
  return next();
}

module.exports = {
  authenticate
};
