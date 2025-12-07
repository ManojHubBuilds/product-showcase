require('dotenv').config();

const ADMIN_TOKEN = process.env.ADMIN_TOKEN || 'supersecrettoken123';

function adminAuth(req, res, next) {
  const token = req.header('x-admin-token');

  if (!token || token !== ADMIN_TOKEN) {
    return res.status(401).json({ message: 'Unauthorized: invalid admin token' });
  }

  next();
}

module.exports = adminAuth;
