CREATE TABLE IF NOT EXISTS player_identities (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  guild_id TEXT NOT NULL,
  discord_user_id TEXT,
  steam_id TEXT,
  eos_id TEXT,
  player_name TEXT,
  source TEXT NOT NULL,
  source_ref TEXT,
  first_seen_at TEXT NOT NULL,
  last_synced_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS game_sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  guild_id TEXT NOT NULL,
  player_key TEXT NOT NULL,
  discord_user_id TEXT,
  steam_id TEXT,
  eos_id TEXT,
  player_name TEXT,
  joined_at TEXT NOT NULL,
  left_at TEXT,
  duration_seconds INTEGER DEFAULT 0,
  source TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS game_presence_snapshots (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  guild_id TEXT NOT NULL,
  captured_at TEXT NOT NULL,
  online_count INTEGER NOT NULL,
  max_players INTEGER,
  players_json TEXT,
  source TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_identities_discord
ON player_identities(guild_id, discord_user_id);

CREATE INDEX IF NOT EXISTS idx_identities_steam
ON player_identities(guild_id, steam_id);

CREATE INDEX IF NOT EXISTS idx_identities_eos
ON player_identities(guild_id, eos_id);

CREATE INDEX IF NOT EXISTS idx_game_sessions_joined
ON game_sessions(guild_id, joined_at);

CREATE INDEX IF NOT EXISTS idx_presence_captured
ON game_presence_snapshots(guild_id, captured_at);
