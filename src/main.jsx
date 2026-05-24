import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

// ─── PASSWORD GATE ────────────────────────────────────────────────────────────
// If the server has ACCESS_PASSWORD set, this gate appears.
// If not, the app loads directly. The gate's purpose: protect your Anthropic
// API credits from random internet traffic.
function Gate({ children }) {
  const [needsAuth, setNeedsAuth] = useState(null); // null = checking
  const [pw, setPw] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    // Check if server requires a password and if we already have a valid token
    const token = localStorage.getItem("assar_access_token");
    fetch("/api/auth-check", {
      headers: token ? { "x-access-token": token } : {},
    })
      .then(r => r.json())
      .then(d => {
        if (d.required && !d.authorized) setNeedsAuth(true);
        else setNeedsAuth(false);
      })
      .catch(() => setNeedsAuth(false));
  }, []);

  const submit = async (e) => {
    e?.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const r = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: pw }),
      });
      const d = await r.json();
      if (d.token) {
        localStorage.setItem("assar_access_token", d.token);
        setNeedsAuth(false);
      } else {
        setError(d.error || "Incorrect password");
      }
    } catch {
      setError("Network error");
    }
    setSubmitting(false);
  };

  if (needsAuth === null) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh", color: "#aaa", fontFamily: "'Work Sans', system-ui, sans-serif" }}>
        Loading…
      </div>
    );
  }

  if (needsAuth) {
    return (
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "center",
        minHeight: "100vh", background: "#F8F3EB",
        fontFamily: "'Work Sans', system-ui, sans-serif", padding: 24,
      }}>
        <form onSubmit={submit} style={{
          background: "#fff", border: "1px solid #E5DDD0", borderRadius: 14,
          padding: "32px 36px", maxWidth: 380, width: "100%",
          boxShadow: "0 2px 20px rgba(0,0,0,0.04)",
        }}>
          <div style={{ fontFamily: "'Crimson Pro', Georgia, serif", fontSize: 22, fontWeight: 500, color: "#5F4B32", marginBottom: 6 }}>
            Garbha Sanskar
          </div>
          <div style={{ fontSize: 12, color: "#aaa", marginBottom: 22 }}>
            Practitioner Certification · ASSAR Wellness
          </div>
          <label style={{ fontSize: 12, color: "#7A6A5A", fontWeight: 500, letterSpacing: "0.04em" }}>
            Access password
          </label>
          <input
            type="password"
            value={pw}
            onChange={e => setPw(e.target.value)}
            autoFocus
            style={{
              width: "100%", marginTop: 6, padding: "10px 14px",
              border: "1px solid #E5DDD0", borderRadius: 10,
              fontSize: 14, fontFamily: "inherit", color: "#5F4B32",
              background: "#FFFDF9", outline: "none", boxSizing: "border-box",
            }}
          />
          {error && (
            <div style={{ fontSize: 12, color: "#A94442", marginTop: 8 }}>{error}</div>
          )}
          <button
            type="submit"
            disabled={submitting || !pw}
            style={{
              width: "100%", marginTop: 18, padding: "10px 14px",
              background: submitting || !pw ? "#E8C98A" : "#C97B2A",
              color: "#fff", border: "none", borderRadius: 10,
              fontSize: 14, fontWeight: 500, cursor: submitting || !pw ? "default" : "pointer",
              fontFamily: "inherit", transition: "background 0.2s",
            }}
          >
            {submitting ? "Checking…" : "Enter"}
          </button>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@400;500;600&family=Work+Sans:wght@400;500&display=swap"
          />
        </form>
      </div>
    );
  }

  return children;
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Gate>
      <App />
    </Gate>
  </React.StrictMode>
);
