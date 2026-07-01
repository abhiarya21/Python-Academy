const express = require('express');
const { pool } = require('../db');
const { requireAuth } = require('../auth');

const router = express.Router();

function computeStreak(activityDates) {
  // activityDates: array of 'YYYY-MM-DD' strings, any order.
  const set = new Set(activityDates);
  const today = new Date();
  const cursor = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
  const toKey = d => d.toISOString().slice(0, 10);

  // If today has no activity yet, a streak is still "alive" as long as
  // yesterday was active - start counting from yesterday in that case.
  if (!set.has(toKey(cursor))) {
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }

  let streak = 0;
  while (set.has(toKey(cursor))) {
    streak += 1;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return streak;
}

router.get('/', requireAuth, async (req, res) => {
  try {
    const { rows } = await pool.query(
      'SELECT lesson_id, status, xp_earned, last_code, completed_at FROM lesson_progress WHERE user_id=$1',
      [req.user.id]
    );
    const lessons = {};
    let totalXp = 0;
    for (const r of rows) {
      lessons[r.lesson_id] = {
        status: r.status,
        xp: r.xp_earned,
        code: r.last_code,
        completedAt: r.completed_at
      };
      totalXp += r.xp_earned;
    }

    const activity = await pool.query(
      'SELECT activity_date FROM user_activity_days WHERE user_id=$1',
      [req.user.id]
    );
    const streak = computeStreak(activity.rows.map(r => r.activity_date));

    res.json({ lessons, totalXp, streak });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to load progress.' });
  }
});

router.post('/:lessonId', requireAuth, async (req, res) => {
  try {
    const { lessonId } = req.params;
    const { status, code, xpEarned } = req.body || {};
    if (!['in_progress', 'completed'].includes(status)) {
      return res.status(400).json({ error: 'status must be in_progress or completed' });
    }

    await pool.query(
      `INSERT INTO lesson_progress (user_id, lesson_id, status, xp_earned, last_code, completed_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, CASE WHEN $3 = 'completed' THEN now() ELSE NULL END, now())
       ON CONFLICT (user_id, lesson_id) DO UPDATE SET
         status = CASE WHEN lesson_progress.status = 'completed' THEN 'completed' ELSE EXCLUDED.status END,
         xp_earned = GREATEST(lesson_progress.xp_earned, EXCLUDED.xp_earned),
         last_code = EXCLUDED.last_code,
         completed_at = COALESCE(lesson_progress.completed_at, EXCLUDED.completed_at),
         updated_at = now()`,
      [req.user.id, lessonId, status, xpEarned || 0, code || null]
    );

    await pool.query(
      `INSERT INTO user_activity_days (user_id, activity_date) VALUES ($1, CURRENT_DATE)
       ON CONFLICT DO NOTHING`,
      [req.user.id]
    );

    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to save progress.' });
  }
});

module.exports = router;
