CREATE TABLE IF NOT EXISTS staff_duty_sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  guild_id TEXT NOT NULL,
  staff_id TEXT NOT NULL,
  started_at TEXT NOT NULL,
  ended_at TEXT,
  duration_seconds INTEGER DEFAULT 0,
  status TEXT DEFAULT 'active',
  start_note TEXT,
  end_note TEXT
);

CREATE TABLE IF NOT EXISTS staff_command_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  guild_id TEXT NOT NULL,
  staff_id TEXT NOT NULL,
  command_name TEXT NOT NULL,
  channel_id TEXT,
  target_user_id TEXT,
  details TEXT,
  status TEXT DEFAULT 'executed',
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_staff_duty_started
ON staff_duty_sessions(guild_id, staff_id, started_at);

CREATE INDEX IF NOT EXISTS idx_staff_logs_created
ON staff_command_logs(guild_id, staff_id, created_at);
