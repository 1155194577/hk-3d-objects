CREATE TABLE IF NOT EXISTS objects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  title_zh TEXT DEFAULT '',
  category TEXT DEFAULT '',
  themes TEXT DEFAULT '',
  description TEXT DEFAULT '',
  tags TEXT DEFAULT '',
  author TEXT DEFAULT '',
  licence TEXT DEFAULT '',
  model_url TEXT NOT NULL,
  thumbnail_url TEXT DEFAULT '',
  source_spec TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_objects_category ON objects(category);
CREATE TABLE IF NOT EXISTS submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL, title_zh TEXT DEFAULT '', category TEXT DEFAULT '',
  themes TEXT DEFAULT '', description TEXT DEFAULT '', tags TEXT DEFAULT '',
  author TEXT DEFAULT '', licence TEXT DEFAULT '',
  model_key TEXT NOT NULL, preview_key TEXT DEFAULT '',
  source_spec TEXT,
  status TEXT DEFAULT 'pending', object_id INTEGER,
  ip_hash TEXT DEFAULT '', ai_classification TEXT DEFAULT '',
  preview_status TEXT DEFAULT 'pending', preview_flag TEXT DEFAULT '',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP, reviewed_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_submissions_status ON submissions(status);
CREATE TABLE IF NOT EXISTS submission_attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ip_hash TEXT,
  user_hash TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_submission_attempts_created ON submission_attempts(created_at);
CREATE TABLE IF NOT EXISTS vibe_generations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ip_hash TEXT,
  user_hash TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_vibe_generations_created ON vibe_generations(created_at);
CREATE TABLE IF NOT EXISTS comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  object_id INTEGER NOT NULL,
  user_sub TEXT,
  author_name TEXT,
  body TEXT NOT NULL,
  ip_hash TEXT,
  status TEXT DEFAULT 'visible',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_comments_object ON comments(object_id,status,id);
