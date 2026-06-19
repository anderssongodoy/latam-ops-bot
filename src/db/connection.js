const fs = require("fs");
const path = require("path");
const Database = require("better-sqlite3");
const { getEnv } = require("../config/env");

let db = null;

function resolveDatabasePath(databasePath = getEnv().databasePath) {
  return path.isAbsolute(databasePath)
    ? databasePath
    : path.join(process.cwd(), databasePath);
}

function getDb() {
  if (db) return db;

  const filePath = resolveDatabasePath();
  fs.mkdirSync(path.dirname(filePath), { recursive: true });

  db = new Database(filePath);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");

  return db;
}

function closeDb() {
  if (!db) return;

  db.close();
  db = null;
}

module.exports = {
  getDb,
  closeDb,
  resolveDatabasePath
};
