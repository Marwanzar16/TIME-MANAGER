const express = require("express");
const { query } = require("../db");
const { authRequired } = require("../auth");

const router = express.Router();

router.post("/", authRequired, async (req, res, next) => {
  try {
    const userId = req.auth.userId;

    const { rows: lastRows } = await query(
      "SELECT status FROM clocks WHERE user_id = $1 ORDER BY time DESC, id DESC LIMIT 1",
      [userId]
    );
    const last = lastRows[0]?.status;
    const nextStatus = last === "IN" ? "OUT" : "IN";

    const { rows } = await query(
      `INSERT INTO clocks (user_id, status)
       VALUES ($1,$2)
       RETURNING id, user_id, status, time`,
      [userId, nextStatus]
    );

    res.status(201).json({ clock: rows[0] });
  } catch (e) {
    next(e);
  }
});

module.exports = router;
