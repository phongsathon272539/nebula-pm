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
      return handleGetTasks(req, res, user);
    }

    if (req.method === 'POST') {
      return handleCreateTask(req, res, user);
    }

    if (req.method === 'PUT') {
      return handleUpdateTask(req, res, user);
    }

    if (req.method === 'DELETE') {
      return handleDeleteTask(req, res, user);
    }

    res.status(404).json({ error: 'Not found' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}

async function handleGetTasks(req, res, user) {
  try {
    const { project_id } = req.query;
    let q = 'SELECT * FROM tasks';
    if (project_id) q += ` WHERE project_id = '${project_id}'`;

    const tasks = await queryDB('tasks');
    res.json(tasks || []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function handleCreateTask(req, res, user) {
  const { title, project_id, status, priority, assignee, due, labels, notes } = req.body;

  if (!title || !project_id) {
    return res.status(400).json({ error: 'Title and project_id required' });
  }

  try {
    const task = await insertDB('tasks', {
      id: Math.floor(Math.random() * 1000000),
      title,
      project_id,
      status: status || 'todo',
      priority: priority || 'med',
      assignee,
      due,
      labels: labels || [],
      notes,
      checklist: [],
      comments: []
    });

    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function handleUpdateTask(req, res, user) {
  const { id } = req.query;
  const updates = req.body;

  if (!id) {
    return res.status(400).json({ error: 'Task ID required' });
  }

  try {
    const task = await updateDB('tasks', id, {
      ...updates,
      updated_at: new Date()
    });

    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function handleDeleteTask(req, res, user) {
  const { id } = req.query;

  if (!id) {
    return res.status(400).json({ error: 'Task ID required' });
  }

  try {
    await deleteDB('tasks', id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
