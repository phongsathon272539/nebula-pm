import jwt from 'jsonwebtoken';
import bcryptjs from 'bcryptjs';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-env';

export function signToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (err) {
    return null;
  }
}

export function hashPassword(password) {
  return bcryptjs.hashSync(password, 10);
}

export function verifyPassword(password, hash) {
  return bcryptjs.compareSync(password, hash);
}

export function getToken(req) {
  const auth = req.headers.authorization || '';
  return auth.replace('Bearer ', '');
}

export function unauthorized(res) {
  return res.status(401).json({ error: 'Unauthorized' });
}
