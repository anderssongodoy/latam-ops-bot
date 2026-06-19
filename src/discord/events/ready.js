const { runMigrations } = require("../../db/migrate");
const logger = require("../../utils/logger");

async function onReady(client) {
  runMigrations();
  logger.info(`Bot connected as ${client.user.tag}`);
}

module.exports = {
  onReady
};
