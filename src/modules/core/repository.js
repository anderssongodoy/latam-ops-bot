const { getDb } = require("../../db/connection");
const { nowISO } = require("../../utils/dates");

function getGuildSettings(guildId) {
  return getDb().prepare(`
    SELECT *
    FROM guild_settings
    WHERE guild_id = ?
  `).get(guildId);
}

function upsertGuildSettings({ guildId, staffChannelId, configuredBy }) {
  const now = nowISO();

  getDb().prepare(`
    INSERT INTO guild_settings (
      guild_id,
      staff_channel_id,
      configured_by,
      created_at,
      updated_at
    )
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(guild_id)
    DO UPDATE SET
      staff_channel_id = excluded.staff_channel_id,
      configured_by = excluded.configured_by,
      updated_at = excluded.updated_at
  `).run(guildId, staffChannelId, configuredBy, now, now);
}

module.exports = {
  getGuildSettings,
  upsertGuildSettings
};
