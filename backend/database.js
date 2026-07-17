import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.resolve(__dirname, 'project_pm.db');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error connecting to database:', err);
  } else {
    console.log('Connected to SQLite database at:', dbPath);
  }
});

export function initDb() {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Create meetings table first to satisfy the Foreign Key constraint
      db.run(`
        CREATE TABLE IF NOT EXISTS meetings (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          date TEXT UNIQUE,
          title TEXT
        )
      `, (err) => {
        if (err) {
          console.error('Error creating meetings table:', err);
          return reject(err);
        }
      });

      // Create post_mortem table exactly as in README.md
      db.run(`
        CREATE TABLE IF NOT EXISTS post_mortem (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          how_bad INTEGER DEFAULT 2,
          impact INTEGER DEFAULT 2,
          overall INTEGER DEFAULT 4,
          area TEXT NOT NULL,
          concern TEXT NOT NULL,
          raised_by TEXT DEFAULT 'Team',
          root_causes TEXT,
          proposed_measures TEXT,
          action_items TEXT,
          accountable_person TEXT,
          status TEXT DEFAULT 'Pending',
          meeting_id INTEGER,
          FOREIGN KEY(meeting_id) REFERENCES meetings(id)
        )
      `, (err) => {
        if (err) {
          console.error('Error creating post_mortem table:', err);
          return reject(err);
        }
        resolve(db);
      });
    });
  });
}

export default db;
