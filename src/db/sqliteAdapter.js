

import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

export class SQLiteAdapter {
  constructor(dbPath = './data/queuectl.db') {
    this.dbPath = dbPath;
    this.db = null;
  }

  async init() {
    this.db = await open({ filename: this.dbPath, driver: sqlite3.Database });
    await this.db.exec(`CREATE TABLE IF NOT EXISTS jobs (
      id TEXT PRIMARY KEY, command TEXT, state TEXT, attempts INTEGER, max_retries INTEGER, created_at TEXT, updated_at TEXT
    );`);
  }

  async getAll() {
    return await this.db.all('SELECT * FROM jobs;');
  }

  async insert(job) {
    await this.db.run(
      'INSERT INTO jobs (id, command, state, attempts, max_retries, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?);',
      job.id, job.command, job.state, job.attempts, job.max_retries, job.created_at, job.updated_at
    );
  }

  async update(job) {
    await this.db.run(
      'UPDATE jobs SET state = ?, attempts = ?, updated_at = ? WHERE id = ?;',
      job.state, job.attempts, job.updated_at, job.id
    );
  }
}
