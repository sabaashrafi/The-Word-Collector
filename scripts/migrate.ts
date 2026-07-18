import { readdirSync, readFileSync } from "fs";
import path from "path";
import Database from "better-sqlite3";

const dbPath = process.env.DATABASE_URL ?? "db/database.sqlite";
const resolvedPath = path.isAbsolute(dbPath) ? dbPath : path.join(process.cwd(), dbPath);
const migrationsDir = path.join(process.cwd(), "db/migrations");

const sqlite = new Database(resolvedPath);
sqlite.pragma("foreign_keys = ON");

const migrationFiles = readdirSync(migrationsDir)
  .filter((file) => file.endsWith(".sql"))
  .sort();

for (const file of migrationFiles) {
  const migration = readFileSync(path.join(migrationsDir, file), "utf8");
  sqlite.exec(migration);
  console.log(`Applied ${file}`);
}

console.log(`Migrations applied to ${resolvedPath}`);
