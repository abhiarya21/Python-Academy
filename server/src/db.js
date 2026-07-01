const { Pool, types } = require('pg');

// Return DATE columns as plain 'YYYY-MM-DD' strings instead of JS Date
// objects, so streak-day comparisons never fall prey to timezone shifting.
types.setTypeParser(1082, val => val); // 1082 = date OID

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL && process.env.DATABASE_URL.includes('localhost')
    ? false
    : { rejectUnauthorized: false }
});

async function initSchema() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id BIGSERIAL PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS lesson_progress (
      id BIGSERIAL PRIMARY KEY,
      user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      lesson_id TEXT NOT NULL,
      status TEXT NOT NULL CHECK (status IN ('in_progress','completed')) DEFAULT 'in_progress',
      xp_earned INTEGER NOT NULL DEFAULT 0,
      last_code TEXT,
      completed_at TIMESTAMPTZ,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      UNIQUE(user_id, lesson_id)
    );

    CREATE TABLE IF NOT EXISTS user_activity_days (
      user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      activity_date DATE NOT NULL,
      PRIMARY KEY (user_id, activity_date)
    );
  `);
}

module.exports = { pool, initSchema };
