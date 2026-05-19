import { queryDB } from './utils/db.js';
import { signToken, verifyPassword, verifyToken, getToken, unauthorized } from './utils/jwt.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    if (req.method === 'POST' && req.url.includes('/api/auth/login')) {
      return handleLogin(req, res);
    }

    if (req.method === 'GET' && req.url.includes('/api/auth/me')) {
      return handleMe(req, res);
    }

    if (req.method === 'POST' && req.url.includes('/api/auth/logout')) {
      return handleLogout(req, res);
    }

    res.status(404).json({ error: 'Not found' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}

async function handleLogin(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }

  try {
    const users = await queryDB('users', { eq: { email } });

    if (!users.length) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = users[0];

    // For demo: check hardcoded passwords from ACCOUNTS
    const DEMO_ACCOUNTS = {
      'admin@acme.studio': 'admin123',
      'june@acme.studio': 'member123',
      'diego@acme.studio': 'member123'
    };

    if (DEMO_ACCOUNTS[email] !== password) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = signToken({
      id: user.id,
      email: user.email,
      role: user.role,
      name: user.name
    });

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        name: user.name
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function handleMe(req, res) {
  const token = getToken(req);

  if (!token) {
    return unauthorized(res);
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    return unauthorized(res);
  }

  res.json(decoded);
}

async function handleLogout(req, res) {
  res.json({ success: true });
}
