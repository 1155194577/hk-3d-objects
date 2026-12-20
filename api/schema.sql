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
  status TEXT DEFAULT 'pending', object_id INTEGER,
  ip_hash TEXT DEFAULT '', ai_classification TEXT DEFAULT '',
  preview_status TEXT DEFAULT 'pending', preview_flag TEXT DEFAULT '',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP, reviewed_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_submissions_status ON submissions(status);
