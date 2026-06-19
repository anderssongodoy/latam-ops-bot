const Database = require("better-sqlite3");

function createSqliteLinksSource(databasePath) {
  if (!databasePath) {
    throw new Error("EXTERNAL_LINKS_DATABASE_PATH is required for sqlite links source.");
  }

  const db = new Database(databasePath, { readonly: true, fileMustExist: true });

  return {
    findByDiscordId(discordUserId) {
      return db.prepare(`
        SELECT *
        FROM links
        WHERE discord_user_id = ?
        LIMIT 1
      `).get(discordUserId);
    },

    listAll() {
      return db.prepare(`
        SELECT *
        FROM links
      `).all();
    },

    close() {
      db.close();
    }
  };
}

module.exports = {
  createSqliteLinksSource
};
