const bcrypt = require('bcryptjs');

module.exports = [
  {
    id: 1,
    username: 'admin',
    password: bcrypt.hashSync('123456', 10),
  },
];
