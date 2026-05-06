const express = require("express");
const { z } = require("zod");
const { query } = require("../db");
const { authRequired, requireRole } = require("../auth");

const router = express.Router();

router.get("/", authRequired, requireRole("manager"), async (_req, res, next) => {
  try {
    const { rows } = await query(
      `SELECT t.id, t.name, t.description, t.manager_id, t.created_at
       FROM teams t
       ORDER BY t.id ASC`
    );
    res.json({ teams: rows });
  } catch (e) {
    next(e);
  }
});

router.post("/", authRequired, requireRole("manager"), async (req, res, next) => {
  try {
    const schema = z.object({ name: z.string().min(1), description: z.string().optional() });
    const body = schema.parse(req.body);

    const { rows } = await query(
      `INSERT INTO teams (name, description, manager_id)
       VALUES ($1,$2,$3)
       RETURNING id, name, description, manager_id, created_at`,
      [body.name, body.description || null, req.auth.userId]
    );

    res.status(201).json({ team: rows[0] });
  } catch (e) {
    if (e?.name === "ZodError") return res.status(400).json({ error: "validation_error", details: e.issues });
    next(e);
  }
});

router.put("/:id", authRequired, requireRole("manager"), async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id)) return res.status(400).json({ error: "invalid_id" });

    const schema = z.object({ name: z.string().min(1).optional(), description: z.string().optional() });
    const body = schema.parse(req.body);

    const fields = [];
    const values = [];
    let idx = 1;

    if (body.name !== undefined) {
      fields.push(`name = $${idx++}`);
      values.push(body.name);
    }
    if (body.description !== undefined) {
      fields.push(`description = $${idx++}`);
      values.push(body.description || null);
    }
    if (fields.length === 0) return res.status(400).json({ error: "no_fields" });

    values.push(id);
    const { rows } = await query(
      `UPDATE teams SET ${fields.join(", ")} WHERE id = $${idx}
       RETURNING id, name, description, manager_id, created_at`,
      values
    );

    if (!rows[0]) return res.status(404).json({ error: "not_found" });
    res.json({ team: rows[0] });
  } catch (e) {
    if (e?.name === "ZodError") return res.status(400).json({ error: "validation_error", details: e.issues });
    next(e);
  }
});

router.delete("/:id", authRequired, requireRole("manager"), async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id)) return res.status(400).json({ error: "invalid_id" });

    const { rowCount } = await query("DELETE FROM teams WHERE id = $1", [id]);
    if (rowCount === 0) return res.status(404).json({ error: "not_found" });
    res.status(204).end();
  } catch (e) {
    next(e);
  }
});

module.exports = router;
