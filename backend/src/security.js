const crypto = require("crypto");

const accessCookieName = "access_token";
const csrfCookieName = "csrf_token";

function cookieOptions({ httpOnly }) {
  const secure = String(process.env.COOKIE_SECURE || "").toLowerCase() === "true";
  const sameSite = (process.env.COOKIE_SAMESITE || "Strict").toLowerCase();

  return {
    httpOnly,
    secure,
    sameSite: sameSite === "lax" ? "Lax" : sameSite === "none" ? "None" : "Strict",
    path: "/"
  };
}

function mintCsrfToken() {
  return crypto.randomBytes(24).toString("base64url");
}

function setSessionCookies(res, jwtToken) {
  const csrfToken = mintCsrfToken();
  res.cookie(accessCookieName, jwtToken, cookieOptions({ httpOnly: true }));
  res.cookie(csrfCookieName, csrfToken, cookieOptions({ httpOnly: false }));
  return csrfToken;
}

function clearSessionCookies(res) {
  res.clearCookie(accessCookieName, cookieOptions({ httpOnly: true }));
  res.clearCookie(csrfCookieName, cookieOptions({ httpOnly: false }));
}

function csrfProtect(req, res, next) {
  const method = String(req.method || "").toUpperCase();
  const unsafe = method !== "GET" && method !== "HEAD" && method !== "OPTIONS";
  if (!unsafe) return next();

  const csrfCookie = req.cookies?.[csrfCookieName];
  const csrfHeader = req.headers["x-csrf-token"];
  if (!csrfCookie || !csrfHeader || csrfCookie !== csrfHeader) {
    return res.status(403).json({ error: "csrf_failed" });
  }

  next();
}

module.exports = {
  accessCookieName,
  csrfCookieName,
  setSessionCookies,
  clearSessionCookies,
  csrfProtect
};
