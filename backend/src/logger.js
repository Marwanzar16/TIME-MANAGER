const fs = require("fs");
const path = require("path");

const logDir = process.env.LOG_DIR || "/var/log/app";
const logFile = process.env.LOG_FILE || path.join(logDir, "app.log");

function ensureLogDir() {
  try {
    fs.mkdirSync(path.dirname(logFile), { recursive: true });
  } catch {}
}

function writeLine(level, message, meta) {
  const base = {
    ts: new Date().toISOString(),
    level,
    msg: message
  };
  const payload = meta ? { ...base, ...meta } : base;
  const line = `${JSON.stringify(payload)}\n`;

  ensureLogDir();
  try {
    fs.appendFileSync(logFile, line);
  } catch {}

  try {
    process.stdout.write(line);
  } catch {}
}

function info(message, meta) {
  writeLine("info", message, meta);
}

function error(message, meta) {
  writeLine("error", message, meta);
}

module.exports = { info, error };
