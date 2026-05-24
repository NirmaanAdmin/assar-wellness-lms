# ASSAR Garbha Sanskar LMS

Practitioner Certification LMS for Aishwarya — 8 modules, 32 units, self-paced. No AI, no API costs. Password-gated. Deployable to Railway in one click.

For the full setup including the Claude.ai Project that handles the "Ask the Guru" function separately, see `SETUP_GUIDE.md` in the parent bundle.

---

## What this is

- React + Vite frontend, Express backend
- Progress tracking via browser localStorage
- Password gate (HMAC-signed 30-day tokens)
- No external dependencies on Anthropic, OpenAI, or any AI provider
- Total runtime cost: just Railway's basic service charge

The original LMS had an embedded "Ask the Guru" AI chat. That has been removed from this variant. The Guru function lives separately as a Claude.ai Project — see the parent setup guide.

---

## Files

```
package.json          deps + scripts (postinstall builds the frontend)
vite.config.js        Vite build config
index.html            entry
server.js             Express: auth + static serving
src/main.jsx          React mount + password gate UI
src/App.jsx           the LMS — sidebar, modules, units, progress
.env.example          two env vars
.gitignore
README.md             this file
```

---

## Env vars (set these on Railway)

| Variable | Required? | Notes |
|---|---|---|
| `ACCESS_PASSWORD` | Strongly recommended | Without it, the site is open to anyone with the URL |
| `TOKEN_SECRET` | Recommended | Run `openssl rand -hex 32`. Without it, sessions invalidate on every redeploy |
| `PORT` | Don't set | Railway injects this automatically |

---

## Local development

```bash
npm install
cp .env.example .env  # set ACCESS_PASSWORD if you want

# Terminal 1
node server.js        # backend on :8080

# Terminal 2  
npm run dev           # frontend on :5173, proxies /api → :8080
```

Open http://localhost:5173. Hot reload on React side.

To preview the production build locally:
```bash
npm run build
npm start
# Open http://localhost:8080
```

---

## Updating course content

All 8 modules and 32 units live inline in `src/App.jsx` as the `COURSE_RAW` constant (a JSON string). To edit:

1. Decode mentally or paste into a JSON formatter
2. Edit carefully — escape quotes (`\"`) where needed
3. Commit and push — Railway auto-redeploys

For bigger rewrites, consider moving `COURSE_RAW` to `src/course.json` so you can edit it as proper JSON without escaping.

**Note:** if you update course content here, also update the corresponding markdown files in the Claude.ai Project so the Guru stays in sync. The course files were extracted from this same `COURSE_RAW` originally.

---

## How the password gate works

- Browser POSTs the password to `/api/auth`
- Server checks against `ACCESS_PASSWORD` env var (constant-time comparison, 500ms delay on failure to slow brute force)
- On success, server returns an HMAC-signed token containing a timestamp and random nonce
- Browser stores the token in `localStorage` as `assar_access_token`
- Token is sent on every page load via `/api/auth-check` to verify it's still valid
- Tokens expire after 30 days

To revoke all sessions immediately: change `TOKEN_SECRET` in Railway → service redeploys → all existing tokens fail verification → everyone gets the password screen again.

---

## Troubleshooting

**"Loading…" forever** → `/api/auth-check` failing. Usually a Railway service that hasn't finished booting. Check the logs.

**Login token rejected after redeploy** → `TOKEN_SECRET` wasn't set, so a fresh one was generated. Set it once in Railway and leave it.

**Build fails on Railway** → Make sure Node ≥ 20. Railway picks recent versions by default.

**Course content not showing** → Hard refresh (Ctrl+Shift+R). Vite cache-busting on the JS bundle should handle this, but stale `index.html` can occasionally need a manual clear.
