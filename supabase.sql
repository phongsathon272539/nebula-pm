-- Nebula PM App - Database Schema

-- Create users table
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'member',
  name TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create projects table
CREATE TABLE projects (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  color TEXT,
  emoji TEXT,
  lead TEXT REFERENCES users(id),
  team TEXT[], -- Array of user IDs
  due DATE,
  desc TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create tasks table
CREATE TABLE tasks (
  id INT PRIMARY KEY,
  title TEXT NOT NULL,
  project_id TEXT REFERENCES projects(id),
  status TEXT NOT NULL DEFAULT 'todo',
  priority TEXT DEFAULT 'med',
  assignee TEXT REFERENCES users(id),
  due DATE,
  labels TEXT[],
  notes TEXT,
  checklist JSONB DEFAULT '[]',
  comments JSONB DEFAULT '[]',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create members table
CREATE TABLE members (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL DEFAULT 'member',
  joined DATE DEFAULT CURRENT_DATE,
  last_seen TEXT,
  online BOOLEAN DEFAULT false,
  focus INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create audit_logs table
CREATE TABLE audit_logs (
  id BIGSERIAL PRIMARY KEY,
  who TEXT REFERENCES users(id),
  action TEXT NOT NULL,
  what TEXT,
  meta JSONB,
  kind TEXT,
  when_happened TIMESTAMP DEFAULT NOW()
);

-- Create activity table
CREATE TABLE activity (
  id BIGSERIAL PRIMARY KEY,
  who TEXT REFERENCES users(id),
  verb TEXT NOT NULL,
  what TEXT,
  meta TEXT,
  when_happened TIMESTAMP DEFAULT NOW()
);

-- Create notifications table
CREATE TABLE notifications (
  id BIGSERIAL PRIMARY KEY,
  user_id TEXT REFERENCES users(id),
  who TEXT,
  message TEXT,
  unread BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE members ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Create policy for users to read their own data
CREATE POLICY "Users can read their own data"
  ON users FOR SELECT
  USING (auth.uid()::text = id);

-- Create policy for authenticated users to read projects
CREATE POLICY "Authenticated users can read projects"
  ON projects FOR SELECT
  USING (auth.role() = 'authenticated');

-- Create policy for authenticated users to read tasks
CREATE POLICY "Authenticated users can read tasks"
  ON tasks FOR SELECT
  USING (auth.role() = 'authenticated');

-- Insert sample data
INSERT INTO users (id, email, password_hash, role, name) VALUES
  ('MK', 'admin@acme.studio', '$2a$10$YourHashedPassword', 'admin', 'Maya Karim'),
  ('JT', 'june@acme.studio', '$2a$10$YourHashedPassword', 'member', 'June Tanaka'),
  ('DP', 'diego@acme.studio', '$2a$10$YourHashedPassword', 'admin', 'Diego Paredes')
ON CONFLICT DO NOTHING;

INSERT INTO projects (id, name, color, emoji, lead, team, due, desc) VALUES
  ('web', 'Atlas Web Relaunch', '#A855F7', '🪐', 'MK', ARRAY['MK','JT','AR','DP','SK'], '2026-06-14', 'Marketing site v3 with new pricing flow and accessibility audit.'),
  ('mob', 'iOS 4.2 — Onboarding', '#22D3EE', '📱', 'JT', ARRAY['JT','AR','SK'], '2026-06-28', 'Rebuild the first-run flow to cut drop-off in steps 2 and 3.'),
  ('brand', 'Brand System v3', '#EC4899', '✨', 'DP', ARRAY['DP','MK','RV'], '2026-05-24', 'Comprehensive design tokens, illustration set, and motion guidelines.'),
  ('data', 'Analytics Migration', '#FBBF24', '📊', 'AR', ARRAY['AR','SK','LH'], '2026-07-09', 'Move events pipeline to Snowflake; retire legacy warehouse.'),
  ('ops', 'Q3 Hiring & GTM', '#34D399', '🚀', 'LH', ARRAY['LH','MK','EC'], '2026-06-30', 'JDs, hiring loops, GTM motion for product-led growth.')
ON CONFLICT DO NOTHING;

INSERT INTO members (id, email, role, joined) VALUES
  ('MK', 'admin@acme.studio', 'admin', '2024-09-12'),
  ('JT', 'june@acme.studio', 'member', '2024-11-04'),
  ('AR', 'adit@acme.studio', 'member', '2025-01-22'),
  ('DP', 'diego@acme.studio', 'admin', '2024-09-20'),
  ('SK', 'sana@acme.studio', 'member', '2025-02-18'),
  ('RV', 'rumi@acme.studio', 'viewer', '2025-03-30'),
  ('LH', 'leo@acme.studio', 'member', '2025-04-15'),
  ('EC', 'esme@acme.studio', 'viewer', '2025-05-01')
ON CONFLICT DO NOTHING;
