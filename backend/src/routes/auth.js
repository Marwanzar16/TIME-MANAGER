const express = require("express");
const bcrypt = require("bcryptjs");
const { z } = require("zod");
const { query } = require("../db");
const { signToken, authRequired } = require("../auth");
const { clearSessionCookies, setSessionCookies, csrfProtect } = require("../security");

const router = express.Router();

router.post("/register", async (req, res, next) => {
  try {
    const schema = z.object({
      first_name: z.string().min(1),
      last_name: z.string().min(1),
      email: z.string().email(),
      phone: z.string().optional(),
      username: z.string().min(3),
      password: z.string().min(6)
    });
    const body = schema.parse(req.body);

    const { rows: countRows } = await query("SELECT COUNT(*)::int AS c FROM users");
    const role = countRows[0].c === 0 ? "manager" : "employee";

    const password_hash = await bcrypt.hash(body.password, 10);

    const { rows } = await query(
      `INSERT INTO users (first_name, last_name, email, phone, username, password_hash, role)
       VALUES ($1,$2,$3,$4,$5,$6,$7)
       RETURNING id, first_name, last_name, email, phone, username, role, created_at`,
      [body.first_name, body.last_name, body.email, body.phone || null, body.username, password_hash, role]
    );

    const token = signToken(rows[0]);
    setSessionCookies(res, token);
    res.status(201).json({ user: rows[0] });
  } catch (e) {
    if (e?.name === "ZodError") return res.status(400).json({ error: "validation_error", details: e.issues });
    if (e?.code === "23505") return res.status(409).json({ error: "conflict" });
    next(e);
  }
});

router.post("/login", async (req, res, next) => {
  try {
    const schema = z.object({ username: z.string().min(1), password: z.string().min(1) });
    const body = schema.parse(req.body);

    const { rows } = await query(
      "SELECT id, username, password_hash, role FROM users WHERE username = $1",
      [body.username]
    );
    const user = rows[0];
    if (!user) return res.status(401).json({ error: "invalid_credentials" });

    const ok = await bcrypt.compare(body.password, user.password_hash);
    if (!ok) return res.status(401).json({ error: "invalid_credentials" });

    const token = signToken(user);
    setSessionCookies(res, token);
    res.json({ ok: true });
  } catch (e) {
    if (e?.name === "ZodError") return res.status(400).json({ error: "validation_error", details: e.issues });
    next(e);
  }
});

router.get("/me", authRequired, async (req, res, next) => {
  try {
    const { rows } = await query(
      "SELECT id, first_name, last_name, email, phone, username, role, created_at FROM users WHERE id = $1",
      [req.auth.userId]
    );
    if (!rows[0]) return res.status(404).json({ error: "not_found" });
    res.json({ user: rows[0] });
  } catch (e) {
    next(e);
  }
});

router.post("/logout", authRequired, csrfProtect, (req, res) => {
  clearSessionCookies(res);
  res.status(204).end();
});

module.exports = router;
