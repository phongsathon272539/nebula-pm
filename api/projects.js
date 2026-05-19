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

  try {
    if (req.method === 'GET') {
      return handleGetProjects(req, res, user);
    }

    if (req.method === 'POST') {
      return handleCreateProject(req, res, user);
    }

    if (req.method === 'PUT') {
      return handleUpdateProject(req, res, user);
    }

    if (req.method === 'DELETE') {
      return handleDeleteProject(req, res, user);
    }

    res.status(404).json({ error: 'Not found' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}

async function handleGetProjects(req, res, user) {
  try {
    const projects = await queryDB('projects');
    res.json(projects || []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function handleCreateProject(req, res, user) {
  const { name, color, emoji, lead, team, due, desc } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'Project name required' });
  }

  try {
    const project = await insertDB('projects', {
      id: `proj_${Date.now()}`,
      name,
      color,
      emoji,
      lead,
      team,
      due,
      desc
    });

    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function handleUpdateProject(req, res, user) {
  const { id } = req.query;
  const updates = req.body;

  if (!id) {
    return res.status(400).json({ error: 'Project ID required' });
  }

  try {
    const project = await updateDB('projects', id, updates);
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function handleDeleteProject(req, res, user) {
  const { id } = req.query;

  if (!id) {
    return res.status(400).json({ error: 'Project ID required' });
  }

  if (user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin only' });
  }

  try {
    await deleteDB('projects', id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
