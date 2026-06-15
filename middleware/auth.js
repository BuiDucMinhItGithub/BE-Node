const jwt = require('jsonwebtoken');

const SECRET = 'my-secret-key';

function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      message: 'Token required',
    });
  }

  try {
    const decoded = jwt.verify(token, SECRET);

    req.user = decoded;

    next();
  } catch {
    return res.status(401).json({
      message: 'Invalid token',
    });
  }
}

module.exports = {
  authenticate,
  SECRET,
};
