const { getDb } = require("../../db/connection");

function getGeneralStats(guildId, today) {
  const db = getDb();

  const totalUsers = db.prepare(`
    SELECT COUNT(*) AS total
    FROM users
    WHERE guild_id = ? AND is_bot = 0
  `).get(guildId).total || 0;

  const insideUsers = db.prepare(`
    SELECT COUNT(*) AS total
    FROM users
    WHERE guild_id = ? AND is_bot = 0 AND is_inside = 1
  `).get(guildId).total || 0;

  const newToday = db.prepare(`
    SELECT COUNT(*) AS total
    FROM users
    WHERE guild_id = ?
    AND is_bot = 0
    AND substr(first_seen_at, 1, 10) = ?
  `).get(guildId, today).total || 0;

  const joinsToday = db.prepare(`
    SELECT COUNT(*) AS total
    FROM member_events
    WHERE guild_id = ?
    AND event_type = 'join'
    AND substr(created_at, 1, 10) = ?
  `).get(guildId, today).total || 0;

  const leavesToday = db.prepare(`
    SELECT COUNT(*) AS total
    FROM member_events
    WHERE guild_id = ?
    AND event_type = 'leave'
    AND substr(created_at, 1, 10) = ?
  `).get(guildId, today).total || 0;

  const messagesToday = db.prepare(`
    SELECT COALESCE(SUM(total), 0) AS total
    FROM messages_daily
    WHERE guild_id = ?
    AND date = ?
  `).get(guildId, today).total || 0;

  return {
    totalUsers,
    insideUsers,
    newToday,
    joinsToday,
    leavesToday,
    messagesToday
  };
}

module.exports = {
  getGeneralStats
};
