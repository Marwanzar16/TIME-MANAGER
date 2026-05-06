const express = require("express");
const cookieParser = require("cookie-parser");
const helmet = require("helmet");
const authRoutes = require("./routes/auth");
const usersRoutes = require("./routes/users");
const teamsRoutes = require("./routes/teams");
const clocksRoutes = require("./routes/clocks");
const reportsRoutes = require("./routes/reports");
const { csrfProtect } = require("./security");
const logger = require("./logger");

const app = express();
app.use(helmet());
app.use(cookieParser());
app.use(express.json());

app.get("/health", (_req, res) => res.json({ ok: true }));

app.use("/auth", authRoutes);
app.use(csrfProtect);
app.use("/users", usersRoutes);
app.use("/teams", teamsRoutes);
app.use("/clocks", clocksRoutes);
app.use("/reports", reportsRoutes);

app.use((err, _req, res, _next) => {
  logger.error("unhandled_error", { err: String(err?.message || err) });
  const status = err.status || 500;
  res.status(status).json({ error: err.code || "internal_error" });
});

module.exports = app;
