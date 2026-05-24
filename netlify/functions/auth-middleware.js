const jwt = require('jsonwebtoken');

const verifyToken = (req) => {
  const token = req.headers['authorization']?.split(' ')[1];

  if (!token) {
    return null;
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    return decoded;
  } catch (error) {
    return null;
  }
};

module.exports = { verifyToken };
