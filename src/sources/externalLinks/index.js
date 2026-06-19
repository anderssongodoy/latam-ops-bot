const { getEnv } = require("../../config/env");
const sqliteSource = require("./sqliteSource");

function createExternalLinksSource() {
  const env = getEnv();

  if (!env.externalLinksEnabled) {
    return null;
  }

  if (env.externalLinksDriver === "sqlite") {
    return sqliteSource.createSqliteLinksSource(env.externalLinksDatabasePath);
  }

  throw new Error(`Unsupported external links driver: ${env.externalLinksDriver}`);
}

module.exports = {
  createExternalLinksSource
};
