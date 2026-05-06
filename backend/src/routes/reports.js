const express = require("express");
const { query } = require("../db");
const { authRequired, requireRole } = require("../auth");

const router = express.Router();

function computeHoursFromClocks(clocks) {
  let totalMs = 0;
  let open = null;

  for (const c of clocks) {
    if (c.status === "IN") open = c.time;
    if (c.status === "OUT" && open) {
      const diff = new Date(c.time).getTime() - new Date(open).getTime();
      if (diff > 0) totalMs += diff;
      open = null;
    }
  }

  return totalMs / 3600000;
}

router.get("/", authRequired, requireRole("manager"), async (_req, res, next) => {
  try {
    const [{ rows: u }, { rows: t }] = await Promise.all([
      query("SELECT COUNT(*)::int AS users FROM users"),
      query("SELECT COUNT(*)::int AS teams FROM teams")
    ]);

    const { rows: clockRows } = await query(
      `SELECT user_id, status, time
       FROM clocks
       WHERE time >= NOW() - INTERVAL '7 days'
       ORDER BY user_id ASC, time ASC, id ASC`
    );

    const byUser = new Map();
    for (const c of clockRows) {
      if (!byUser.has(c.user_id)) byUser.set(c.user_id, []);
      byUser.get(c.user_id).push(c);
    }

    const hoursByUserLast7Days = [];
    for (const [userId, clocks] of byUser.entries()) {
      hoursByUserLast7Days.push({
        user_id: userId,
        hours: Number(computeHoursFromClocks(clocks).toFixed(2))
      });
    }

    res.json({
      kpis: {
        total_users: u[0].users,
        total_teams: t[0].teams,
        clocks_last_7_days: clockRows.length,
        hours_by_user_last_7_days: hoursByUserLast7Days
      }
    });
  } catch (e) {
    next(e);
  }
});

module.exports = router;
