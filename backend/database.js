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

      // Create post_mortem table exactly as in README.md with enhanced metrics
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
          estimated_cost_impact REAL DEFAULT 0,
          estimated_days_delayed INTEGER DEFAULT 0,
          score_justification TEXT,
          date_raised TEXT,
          date_acknowledged TEXT,
          date_resolved TEXT,
          FOREIGN KEY(meeting_id) REFERENCES meetings(id)
        )
      `, (err) => {
        if (err) {
          console.error('Error creating post_mortem table:', err);
          return reject(err);
        }

        // Migration: Ensure new columns exist on existing SQLite databases
        const columnsToAdd = [
          'ALTER TABLE post_mortem ADD COLUMN estimated_cost_impact REAL DEFAULT 0',
          'ALTER TABLE post_mortem ADD COLUMN estimated_days_delayed INTEGER DEFAULT 0',
          'ALTER TABLE post_mortem ADD COLUMN score_justification TEXT',
          'ALTER TABLE post_mortem ADD COLUMN date_raised TEXT',
          'ALTER TABLE post_mortem ADD COLUMN date_acknowledged TEXT',
          'ALTER TABLE post_mortem ADD COLUMN date_resolved TEXT'
        ];

        columnsToAdd.forEach(sql => {
          db.run(sql, () => {
            // Ignore error if column already exists
          });
        });

        resolve(db);
      });
    });
  });
}

export default db;
