const jwt = require("jsonwebtoken");
const { accessCookieName } = require("./security");

function signToken(user) {
  const payload = { sub: user.id, role: user.role };
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "2h"
  });
}

function authRequired(req, res, next) {
  const header = req.headers.authorization || "";
  const [scheme, headerToken] = header.split(" ");
  const cookieToken = req.cookies?.[accessCookieName];
  const token = scheme === "Bearer" ? headerToken : cookieToken;

  if (!token) return res.status(401).json({ error: "missing_token" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.auth = { userId: decoded.sub, role: decoded.role };
    next();
  } catch {
    return res.status(401).json({ error: "invalid_token" });
  }
}

function requireRole(role) {
  return (req, res, next) => {
    if (!req.auth) return res.status(401).json({ error: "unauthorized" });
    if (req.auth.role !== role) return res.status(403).json({ error: "forbidden" });
    next();
  };
}

module.exports = { signToken, authRequired, requireRole };
