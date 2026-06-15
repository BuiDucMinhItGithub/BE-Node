const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const users = require('../data/user');
const { SECRET } = require('../middleware/auth');

const router = express.Router();

router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  const user = users.find((u) => u.username === username);

  if (!user) {
    return res.status(401).json({
      message: 'Invalid username or password',
    });
  }

  const matched = await bcrypt.compare(password, user.password);

  if (!matched) {
    return res.status(401).json({
      message: 'Invalid username or password',
    });
  }

  const token = jwt.sign(
    {
      userId: user.id,
      username: user.username,
    },
    SECRET,
    {
      expiresIn: '1h',
    }
  );

  res.json({
    accessToken: token,
  });
});

module.exports = router;
