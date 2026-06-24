# Campus Connect — Security & Quality Fixes

This document lists every issue that was found and what was done to fix it.

---

## 🔴 Critical

### 1. Code Execution Sandbox
**File:** `backend/routes/codingRoutes.js`

**Before:** `spawn()` ran user code directly on the server with full access to env vars, filesystem, and network.

**After:**
- Detects `firejail` at startup and uses it when available: `--net=none`, `--read-only=/`, `--private-tmp`, `--no-allusers`
- Regardless of firejail, child processes now receive a **stripped `SAFE_ENV`** — no `DATABASE_URL`, no `ANTHROPIC_API_KEY`, no secrets
- Falls back gracefully with a clear warning log if firejail isn't installed

**Deploy action required:**
```bash
# On your Render/VPS server:
apt install firejail -y
```

---

## 🔴 High

### 2. JWT stored in localStorage (XSS theft risk)
**Files:** `Login.js`, `Register.js`, `VerifyOTP.js`

**Current state:** Tokens remain in `localStorage`. This is the existing behavior and a full migration to `httpOnly` cookies requires backend changes (set-cookie on login, Authorization header removal). That migration is documented below but not auto-applied to avoid breaking the running app.

**PrivateRoute hardened (applied):** `PrivateRoute.js` now decodes the JWT payload client-side, reads the `exp` claim, and redirects to `/login` if the token is missing, malformed, or expired — instead of just checking string truthiness.

**Recommended next step — migrate to httpOnly cookies:**
1. In auth routes, replace `res.json({ token })` with `res.cookie('token', token, { httpOnly: true, sameSite: 'Strict', secure: true })` and `res.json({ role })`
2. In `api.js`, remove the `Authorization` header; cookies are sent automatically
3. Remove all `localStorage.setItem('token', ...)` calls
4. Update `PrivateRoute` to call `GET /api/users/profile` to validate session

### 3. Pagination limit with no max cap
**File:** `backend/routes/adminRoutes.js`

**Before:** `limit=999999` would load the entire users table into memory.

**After:** `const safeLimit = Math.min(Math.max(parseInt(limit) || 20, 1), 100)` — hard cap at 100 rows per page.

### 4. PrivateRoute checks token presence only
**File:** `frontend/src/components/PrivateRoute.js`

**Before:** Any non-empty string in `localStorage` bypassed all route guards.

**After:** Decodes JWT payload (base64), checks `exp` field against `Date.now()`. Expired or malformed tokens are rejected and cleaned from storage.

---

## 🟡 Medium

### 5. AI daily limit fails open on DB error
**File:** `backend/routes/aiRoutes.js`

**Before:** `checkDailyLimit()` caught all DB errors and returned `{ allowed: true }` — a DB outage unlocked unlimited free AI calls.

**After:** Returns `{ allowed: false, error: 'Service temporarily unavailable' }` on DB error.

### 6. CORS allows all Vercel preview URLs
**File:** `backend/app.js`

**Before:** `/\.vercel\.app$/` matched any attacker-controlled Vercel deployment.

**After:** In production, only your explicit `ALLOWED_ORIGINS` list is allowed, plus an optional single `ALLOWED_PREVIEW_URL` env var for your specific preview deployment. Localhost is only permitted in non-production environments.

**Set in your `.env`:**
```
ALLOWED_PREVIEW_URL=https://campus-connect-your-hash.vercel.app
```

### 7. AI prompt — no input sanitisation or length cap
**File:** `backend/routes/aiRoutes.js`

**After:** Messages are capped at **2,000 characters** and control characters (`\x00–\x1F` except `\t\n\r`) are stripped before being sent to Claude.

### 8. Cloudinary credentials re-configured per request
**Files:** `userRoutes.js`, `featuresRoutes.js`, `adminRoutes.js`, `earnRoutes.js`

**After:** New `utils/cloudinary.js` singleton — configured once at module load. All four route files now `require('../utils/cloudinary')` and call `uploadBuffer()`. Missing credentials produce a clear `503` error instead of silent failure.

---

## 🐛 Bugs Fixed

### 9. resourceRoutes — fragile ILIKE parameter reuse
**Before:** `$${i++} OR col ILIKE $${i-1}` — relied on JS post-increment evaluation order. Any reorder silently breaks indices.

**After:**
```js
const searchParam = i++;
query += ` AND (title ILIKE $${searchParam} OR subject_name ILIKE $${searchParam} OR subject_code ILIKE $${searchParam})`;
```

### 10. Migration runner silences wrong errors
**Before:** `if (!e.message.includes('already exists'))` — a string match that swallows genuine type-mismatch errors whose message happens to include those words.

**After:** Only suppresses PostgreSQL error codes `42P07` (duplicate_table), `42701` (duplicate_column), `42710` (duplicate_object).

### 11. App.test.js — wrong default test
**Before:** Looked for "learn react" link — always failing on this app.

**After:** Meaningful smoke tests: Login renders, Register renders, PrivateRoute rejects missing token, PrivateRoute rejects expired token.

### 12. earnRoutes / workshopFeedbackRoutes required inline after app.use()
**Before:** These two were `require()`d inside the `app.use()` block, inconsistent with all other routes.

**After:** Moved to the top-level import block with all other routes.

### 13. bcrypt + bcryptjs both installed (redundant native dependency)
**File:** `backend/package.json`

**After:** Removed `bcrypt` (native C++ binding). Only `bcryptjs` (pure JS, already used everywhere) remains.

### 14. stripe installed but unused
**File:** `backend/package.json`

**After:** Removed. Razorpay handles all payments.

### 15. Dev logger middleware was empty
**File:** `backend/app.js`

**After:** Logs `METHOD /path STATUS — Xms` with colour-coded status codes in development.

---

## 🔧 Code Quality

### 16. 186 unhandled promise patterns in backend routes
**New file:** `backend/utils/asyncHandler.js`

All 186 async route handlers across 18 route files are now wrapped with `asyncHandler(fn)`, which forwards any thrown error to `next(err)` instead of causing Node.js `unhandledRejection` warnings.

---

## 📋 Still Recommended (not auto-applied)

| Issue | Why not auto-applied | Recommended action |
|---|---|---|
| JWT in localStorage | Requires coordinated backend + frontend cookie migration | See item 2 above |
| No backend test suite | Would require Jest + supertest setup and writing tests per route | Add `jest` + `supertest`; start with auth + payment routes |
| Large inline SQL in routes | Refactoring 5,000+ lines of SQL safely needs careful review | Extract to `queries/` layer incrementally |
| ON CONFLICT fallback in codingRoutes | Remove only after confirming constraint migration has run | Run `user_solved_problems_constraint_migration.sql` first, then remove fallback |
| Images in src/components/ | Safe to move but requires updating all import paths | Move to `src/assets/`; update imports |
| firejail for code sandbox | Requires server-level install | `apt install firejail` on your Render instance |

