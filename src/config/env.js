require("dotenv").config();

function readNumber(name, fallback) {
  const raw = process.env[name];
  if (raw === undefined || raw === "") return fallback;

  const value = Number(raw);
  if (!Number.isFinite(value)) {
    throw new Error(`Invalid numeric env value for ${name}: ${raw}`);
  }

  return value;
}

function readBoolean(name, fallback) {
  const raw = process.env[name];
  if (raw === undefined || raw === "") return fallback;

  return !["0", "false", "no", "off"].includes(String(raw).toLowerCase());
}

function getEnv() {
  return {
    discordToken: process.env.DISCORD_TOKEN || "",
    clientId: process.env.CLIENT_ID || "",
    guildId: process.env.GUILD_ID || "",
    staffBotChannelId: process.env.STAFF_BOT_CHANNEL_ID || "",
    databasePath: process.env.DATABASE_PATH || "data/metricas.sqlite",
    autoMemberSyncMinutes: readNumber("AUTO_MEMBER_SYNC_MINUTES", 60),
    dailyReportEnabled: readBoolean("DAILY_REPORT_ENABLED", true),
    dailyReportHour: readNumber("DAILY_REPORT_HOUR", 8),
    dailyReportMinute: readNumber("DAILY_REPORT_MINUTE", 0),
    externalLinksEnabled: readBoolean("EXTERNAL_LINKS_ENABLED", false),
    externalLinksDriver: process.env.EXTERNAL_LINKS_DRIVER || "sqlite",
    externalLinksDatabasePath: process.env.EXTERNAL_LINKS_DATABASE_PATH || "",
    gameRconEnabled: readBoolean("GAME_RCON_ENABLED", false),
    gameLogsEnabled: readBoolean("GAME_LOGS_ENABLED", false)
  };
}

function requireBotEnv(env = getEnv()) {
  const missing = [];

  if (!env.discordToken) missing.push("DISCORD_TOKEN");
  if (!env.clientId) missing.push("CLIENT_ID");
  if (!env.guildId) missing.push("GUILD_ID");

  if (missing.length > 0) {
    throw new Error(`Missing required env values: ${missing.join(", ")}`);
  }

  return env;
}

module.exports = {
  getEnv,
  requireBotEnv
};
