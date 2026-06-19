const fs = require("fs");
const path = require("path");
const { getDb } = require("./connection");

function ensureMigrationsTable(db) {
  db.prepare(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      id TEXT PRIMARY KEY,
      applied_at TEXT NOT NULL
    )
  `).run();
}

function listMigrationFiles() {
  const dir = path.join(__dirname, "migrations");

  return fs.readdirSync(dir)
    .filter(file => file.endsWith(".sql"))
    .sort()
    .map(file => ({
      id: file,
      path: path.join(dir, file)
    }));
}

function runMigrations() {
  const db = getDb();
  ensureMigrationsTable(db);

  const applied = new Set(
    db.prepare("SELECT id FROM schema_migrations").all().map(row => row.id)
  );

  const files = listMigrationFiles();
  let appliedCount = 0;

  const apply = db.transaction(file => {
    const sql = fs.readFileSync(file.path, "utf8");
    db.exec(sql);
    db.prepare(`
      INSERT INTO schema_migrations (id, applied_at)
      VALUES (?, ?)
    `).run(file.id, new Date().toISOString());
  });

  for (const file of files) {
    if (applied.has(file.id)) continue;

    apply(file);
    appliedCount++;
    console.log(`Applied migration: ${file.id}`);
  }

  if (appliedCount === 0) {
    console.log("Database is already up to date.");
  }
}

module.exports = {
  runMigrations
};
