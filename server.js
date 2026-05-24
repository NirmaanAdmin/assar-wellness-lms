// ─── ASSAR LMS Server ────────────────────────────────────────────────────────
// Serves the built React app. Handles password gate for access control.
// No AI calls — the LMS is self-contained content. The "Ask the Guru" function
// lives separately as a Claude.ai Project (see PROJECT_SETUP.md).

import express from "express";
import compression from "compression";
import crypto from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 8080;

// ─── ENV ──────────────────────────────────────────────────────────────────────
const ACCESS_PASSWORD = process.env.ACCESS_PASSWORD || ""; // optional
const TOKEN_SECRET = process.env.TOKEN_SECRET || crypto.randomBytes(32).toString("hex");

// ─── AUTH HELPERS ────────────────────────────────────────────────────────────
function signToken() {
  const payload = `${Date.now()}.${crypto.randomBytes(16).toString("hex")}`;
  const sig = crypto.createHmac("sha256", TOKEN_SECRET).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

function verifyToken(token) {
  if (!token || typeof token !== "string") return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [ts, nonce, sig] = parts;
  const expected = crypto.createHmac("sha256", TOKEN_SECRET).update(`${ts}.${nonce}`).digest("hex");
  try {
    if (!crypto.timingSafeEqual(Buffer.from(sig, "hex"), Buffer.from(expected, "hex"))) return false;
  } catch {
    return false;
  }
  // Tokens valid for 30 days
  const age = Date.now() - parseInt(ts, 10);
  if (age > 30 * 24 * 60 * 60 * 1000) return false;
  return true;
}

// ─── APP ─────────────────────────────────────────────────────────────────────
const app = express();
app.use(compression());
app.use(express.json({ limit: "256kb" }));
app.set("trust proxy", 1);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

// Auth check
app.get("/api/auth-check", (req, res) => {
  if (!ACCESS_PASSWORD) {
    return res.json({ required: false, authorized: true });
  }
  const token = req.headers["x-access-token"];
  res.json({ required: true, authorized: verifyToken(token) });
});

// Auth — exchange password for a token
app.post("/api/auth", (req, res) => {
  if (!ACCESS_PASSWORD) return res.json({ token: "open" });
  const { password } = req.body || {};
  if (typeof password !== "string") {
    return res.status(400).json({ error: "Password required" });
  }
  const a = Buffer.from(password.padEnd(64, "\0").slice(0, 64));
  const b = Buffer.from(ACCESS_PASSWORD.padEnd(64, "\0").slice(0, 64));
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b) || password !== ACCESS_PASSWORD) {
    return setTimeout(() => res.status(401).json({ error: "Incorrect password" }), 500);
  }
  res.json({ token: signToken() });
});

// ─── STATIC FILES ────────────────────────────────────────────────────────────
const distPath = path.join(__dirname, "dist");
app.use(express.static(distPath, { maxAge: "1h", index: false }));

// SPA fallback — every non-API route returns index.html
app.get(/^(?!\/api\/).*/, (req, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});

app.listen(PORT, () => {
  console.log(`ASSAR LMS running on port ${PORT}`);
  console.log(`Password gate: ${ACCESS_PASSWORD ? "ENABLED" : "DISABLED (open access)"}`);
});
