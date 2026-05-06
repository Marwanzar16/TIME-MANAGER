const express = require("express");
const bcrypt = require("bcryptjs");
const { z } = require("zod");
const { query } = require("../db");
const { authRequired, requireRole } = require("../auth");

const router = express.Router();

router.get("/", authRequired, requireRole("manager"), async (_req, res, next) => {
  try {
    const { rows } = await query(
      "SELECT id, first_name, last_name, email, phone, username, role, created_at FROM users ORDER BY id ASC"
    );
    res.json({ users: rows });
  } catch (e) {
    next(e);
  }
});

router.post("/", authRequired, requireRole("manager"), async (req, res, next) => {
  try {
    const schema = z.object({
      first_name: z.string().min(1),
      last_name: z.string().min(1),
      email: z.string().email(),
      phone: z.string().optional(),
      username: z.string().min(3),
      password: z.string().min(6),
      role: z.enum(["employee", "manager"])
    });
    const body = schema.parse(req.body);

    const password_hash = await bcrypt.hash(body.password, 10);

    const { rows } = await query(
      `INSERT INTO users (first_name, last_name, email, phone, username, password_hash, role)
       VALUES ($1,$2,$3,$4,$5,$6,$7)
       RETURNING id, first_name, last_name, email, phone, username, role, created_at`,
      [body.first_name, body.last_name, body.email, body.phone || null, body.username, password_hash, body.role]
    );

    res.status(201).json({ user: rows[0] });
  } catch (e) {
    if (e?.name === "ZodError") return res.status(400).json({ error: "validation_error", details: e.issues });
    if (e?.code === "23505") return res.status(409).json({ error: "conflict" });
    next(e);
  }
});

router.put("/:id", authRequired, async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id)) return res.status(400).json({ error: "invalid_id" });

    const isSelf = req.auth.userId === id;
    const isManager = req.auth.role === "manager";
    if (!isSelf && !isManager) return res.status(403).json({ error: "forbidden" });

    const schema = z.object({
      first_name: z.string().min(1).optional(),
      last_name: z.string().min(1).optional(),
      email: z.string().email().optional(),
      phone: z.string().optional(),
      password: z.string().min(6).optional(),
      role: z.enum(["employee", "manager"]).optional()
    });
    const body = schema.parse(req.body);

    if (body.role && !isManager) return res.status(403).json({ error: "forbidden" });

    const fields = [];
    const values = [];
    let idx = 1;

    for (const key of ["first_name", "last_name", "email", "phone", "role"]) {
      if (body[key] !== undefined) {
        fields.push(`${key} = $${idx++}`);
        values.push(body[key] === "" ? null : body[key]);
      }
    }

    if (body.password) {
      const password_hash = await bcrypt.hash(body.password, 10);
      fields.push(`password_hash = $${idx++}`);
      values.push(password_hash);
    }

    if (fields.length === 0) return res.status(400).json({ error: "no_fields" });

    values.push(id);
    const { rows } = await query(
      `UPDATE users SET ${fields.join(", ")} WHERE id = $${idx}
       RETURNING id, first_name, last_name, email, phone, username, role, created_at`,
      values
    );

    if (!rows[0]) return res.status(404).json({ error: "not_found" });
    res.json({ user: rows[0] });
  } catch (e) {
    if (e?.name === "ZodError") return res.status(400).json({ error: "validation_error", details: e.issues });
    if (e?.code === "23505") return res.status(409).json({ error: "conflict" });
    next(e);
  }
});

router.delete("/:id", authRequired, async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id)) return res.status(400).json({ error: "invalid_id" });

    const isSelf = req.auth.userId === id;
    const isManager = req.auth.role === "manager";
    if (!isSelf && !isManager) return res.status(403).json({ error: "forbidden" });

    const { rowCount } = await query("DELETE FROM users WHERE id = $1", [id]);
    if (rowCount === 0) return res.status(404).json({ error: "not_found" });
    res.status(204).end();
  } catch (e) {
    next(e);
  }
});

router.get("/:id/clocks", authRequired, async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id)) return res.status(400).json({ error: "invalid_id" });

    const isSelf = req.auth.userId === id;
    const isManager = req.auth.role === "manager";
    if (!isSelf && !isManager) return res.status(403).json({ error: "forbidden" });

    const { rows } = await query(
      "SELECT id, user_id, status, time FROM clocks WHERE user_id = $1 ORDER BY time DESC, id DESC",
      [id]
    );
    res.json({ clocks: rows });
  } catch (e) {
    next(e);
  }
});

module.exports = router;
