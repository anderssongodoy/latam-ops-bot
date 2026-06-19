CREATE TABLE IF NOT EXISTS rules (
  guild_id TEXT NOT NULL,
  code TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  created_by TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (guild_id, code)
);

CREATE TABLE IF NOT EXISTS sanctions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  guild_id TEXT NOT NULL,
  user_id TEXT NOT NULL,
  staff_id TEXT NOT NULL,
  rule_code TEXT NOT NULL,
  sanction_type TEXT NOT NULL,
  reason TEXT NOT NULL,
  duration_minutes INTEGER DEFAULT 0,
  status TEXT DEFAULT 'active',
  voided_by TEXT,
  voided_reason TEXT,
  voided_at TEXT,
  source TEXT DEFAULT 'manual_bot',
  source_id TEXT,
  import_hash TEXT,
  imported_at TEXT,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS isolations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  guild_id TEXT NOT NULL,
  user_id TEXT,
  player_key TEXT,
  reason TEXT NOT NULL,
  started_at TEXT NOT NULL,
  ended_at TEXT,
  duration_seconds INTEGER DEFAULT 0,
  source TEXT DEFAULT 'manual_bot',
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_sanctions_user_created
ON sanctions(guild_id, user_id, created_at);

CREATE INDEX IF NOT EXISTS idx_sanctions_rule_created
ON sanctions(guild_id, rule_code, created_at);

CREATE INDEX IF NOT EXISTS idx_sanctions_staff_created
ON sanctions(guild_id, staff_id, created_at);

CREATE INDEX IF NOT EXISTS idx_isolations_started
ON isolations(guild_id, started_at);
