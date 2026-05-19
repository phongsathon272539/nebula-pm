import { queryDB, insertDB, updateDB, deleteDB } from './utils/db.js';
import { verifyToken, getToken, unauthorized } from './utils/jwt.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const token = getToken(req);
  const user = verifyToken(token);

  if (!user) {
    return unauthorized(res);
  }

  if (user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }

  try {
    if (req.url.includes('/api/admin/members')) {
      if (req.method === 'GET') return handleGetMembers(req, res);
      if (req.method === 'POST') return handleInviteMember(req, res);
      if (req.method === 'PUT') return handleUpdateMember(req, res);
      if (req.method === 'DELETE') return handleDeleteMember(req, res);
    }

    if (req.url.includes('/api/admin/audit')) {
      if (req.method === 'GET') return handleGetAudit(req, res);
    }

    res.status(404).json({ error: 'Not found' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}

async function handleGetMembers(req, res) {
  try {
    const members = await queryDB('members');
    res.json(members || []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function handleInviteMember(req, res) {
  const { email, role } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'Email required' });
  }

  try {
    const member = await insertDB('members', {
      id: email.split('@')[0].toUpperCase(),
      email,
      role: role || 'member',
      joined: new Date().toISOString().split('T')[0]
    });

    res.status(201).json(member);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function handleUpdateMember(req, res) {
  const { id } = req.query;
  const { role } = req.body;

  if (!id || !role) {
    return res.status(400).json({ error: 'ID and role required' });
  }

  try {
    const member = await updateDB('members', id, { role });
    res.json(member);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function handleDeleteMember(req, res) {
  const { id } = req.query;

  if (!id) {
    return res.status(400).json({ error: 'Member ID required' });
  }

  try {
    await deleteDB('members', id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function handleGetAudit(req, res) {
  try {
    const logs = await queryDB('audit_logs');
    res.json(logs || []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
