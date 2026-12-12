# Instant Services 247

Full-stack rebuild of [instantservices247.co.uk](https://instantservices247.co.uk/) for **Instant Services 247 LTD** — a 24/7 emergency and planned electrical service across London.

The site is built with Next.js App Router, TypeScript, Tailwind CSS, Prisma and SQLite. It includes a hidden operations portal, UK GDPR controls, public inquiry/review forms, a managed service catalogue and SEO/NAP data driven from a single source of truth.

The default build uses an **ephemeral demo database**: every server process starts with a fresh SQLite database that is created and seeded automatically. It needs no database account, server or payment method, which makes free deployment possible. Inquiries, reviews and admin edits reset when the process restarts.

---

## Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 App Router + React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 3 |
| Database | SQLite (ephemeral demo database, auto-seeded) |
| ORM | Prisma 6 |
| Validation | Zod |
| Auth | Custom scrypt + signed JWT session cookie (`jose`) |
| Deployment | Any Node.js 20+ host, including free tiers (Vercel, Render, Railway, Fly.io) |

---

## What is included

### Public website

- Home, About, Services, service detail pages, Reviews, Contact Us and Privacy Policy.
- All 18 emergency/standard electrical services with descriptive keyword slugs.
- Click-to-call for both numbers: `+44 7537 858862` and `+44 7862 796275`.
- WhatsApp click-to-chat with pre-filled emergency/quote messages.
- Inquiry form and moderated review submission form.
- Current electrician price list on the homepage, services page and service detail sidebars, with a compact link from the contact page.
- A hero image slideshow with five related photographs, captions, dots, previous/next controls and a pause button. It respects `prefers-reduced-motion`.
- Mobile navigation, sticky call/WhatsApp actions and accessible keyboard navigation.
- UK GDPR privacy notice covering controller identity, lawful bases, retention, transfers, rights and ICO complaints.

### Protected operations portal

- Hidden sign-in at `ADMIN_LOGIN_PATH` (default `/ops-portal/login`).
- No Admin, Login or Sign In links anywhere on the public site or in the sitemap.
- Dashboard KPIs: new inquiries, pending reviews, active services and average rating.
- Inquiry manager: filter by status, search by name/phone/postcode/email, update status, add internal notes, one-click WhatsApp/call, delete and anonymise.
- Service editor: create/edit title, slug, category, summary, description, SEO title/meta description, image and active toggle.
- Review moderator: approve, unapprove and delete reviews.
- NAP/business settings editor: brand name, legal name, phones, WhatsApp, email, address and coverage areas.
- All admin changes go through an obscured, configurable API prefix with session, origin and CSRF checks.

### SEO and NAP

- Centralised business information in `src/config/site.ts`, merged with the `site_settings` database row.
- Descriptive service slugs and permanent 301 redirects from `/service-1` … `/service-18`.
- Self-referencing canonical URLs, Open Graph/Twitter metadata and keyword-rich titles/descriptions (titles under 60 characters, descriptions 145–155 characters).
- Dynamic `sitemap.xml` from active database services and `robots.txt` that excludes admin and API paths.
- `Electrician` / `LocalBusiness` and `AggregateRating` JSON-LD on the homepage, with `Service` and `BreadcrumbList` schema on service pages.
- Conflicting legacy domain/email references (`instantservices365.co.uk`, personal `@gmail.com`) removed.

---

## Requirements

- Node.js **20 or newer**
- npm **10 or newer**
- No database service, account or connection string

---

## Local setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create `.env`

Copy the example file:

```bash
# macOS/Linux
cp .env.example .env

# Windows PowerShell
Copy-Item .env.example .env
```

Generate two independent secrets:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
```

Set at minimum:

```dotenv
DATABASE_URL="file:./demo.db"
IS247_PERSISTENT_DB="false"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"

SESSION_SECRET="<48-byte-random-value>"
FORM_TOKEN_SECRET="<a-different-48-byte-random-value>"
SESSION_TTL_HOURS="8"

ADMIN_LOGIN_PATH="/ops-portal/login"
ADMIN_API_PREFIX="x9-ops"

ADMIN_EMAIL="ops@example.com"
ADMIN_NAME="Instant Services 247 Operations"
ADMIN_PASSWORD="<at-least-12-characters; 20+ preferred>"
```

`FORM_TOKEN_SECRET` signs anti-spam form timing tokens and hashes IPs for rate limiting. If it is omitted, the app falls back to `SESSION_SECRET`, but use a separate value in production.

### 3. Run locally

```bash
npm run dev
```

Open `http://localhost:3000`. The first database query creates a temporary SQLite file, creates the tables and seeds the admin account, the 18 services, the reviews and the business settings. No migration or seed command is needed.

Operations sign-in:

- Default URL: `http://localhost:3000/ops-portal/login`
- Credentials: `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `.env`.
- The account is recreated on every new server process, so a password change applies on restart.

> `ADMIN_PASSWORD` must be at least 12 characters. The login form accepts up to 200 characters. Use a password manager and a unique value.

### 4. Optional: a persistent local database

For local development where admin edits and test inquiries should survive a restart:

```bash
# .env
DATABASE_URL="file:./demo.db"
IS247_PERSISTENT_DB="true"

npm run setup        # generate + db push + seed
npm run dev
```

To apply the committed SQLite migration instead of `db push`:

```bash
npm run db:deploy
npm run db:seed
```

The migration is in `prisma/migrations/20261210000000_init/migration.sql`. Persistent mode is optional; deployed demo instances use the ephemeral database unless `IS247_PERSISTENT_DB=true` is set.

---

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run start` | Start the production server after a build |
| `npm run lint` | Run Next.js linting |
| `npm run typecheck` | Run `tsc --noEmit` |
| `npm run db:generate` | Generate the Prisma client |
| `npm run postinstall` | Regenerate Prisma Client after install (runs automatically with `npm ci`) |
| `npm run db:push` | Push the Prisma schema to a development database |
| `npm run db:migrate` | Create/apply a development migration |
| `npm run db:deploy` | Apply committed migrations (production) |
| `npm run db:seed` | Seed admin, services, reviews and settings |
| `npm run db:studio` | Open Prisma Studio |
| `npm run setup` | Generate + `db push` + seed (fresh local setup) |

---

## Hidden admin entry point

The public site must never link to the operations portal. The following controls are in place:

- There are **no** admin/login/sign-in links in the header, footer, public pages or sitemap.
- `ADMIN_LOGIN_PATH` controls the sign-in URL. The default is `/ops-portal/login`.
- If a custom path is set, the canonical `/ops-portal/login` route returns 404.
- Unauthenticated requests to `/admin` return a plain 404, so the configured path is not leaked.
- Authenticated requests to `/admin` redirect to `/ops-portal`.
- `/ops-portal`, the configured sign-in path and `/api/*` send `noindex`, `nofollow`, `noarchive` and `no-store` headers.
- `robots.txt` disallows admin/API paths but deliberately does not print a custom `ADMIN_LOGIN_PATH`, because `robots.txt` is public.

To change the entry point, update `.env` and restart the server:

```dotenv
ADMIN_LOGIN_PATH="/private-ops-8f2c1d/login"
ADMIN_API_PREFIX="x9-ops"
```

The API prefix is sanitised to lowercase letters, numbers and hyphens. The admin UI reads it from the server, so changing it does not require a code change.

> Changing `ADMIN_LOGIN_PATH` does not invalidate existing sessions. Use a new `SESSION_SECRET` to sign out every operator.

---

## Security design

### Authentication

- **scrypt** with a unique 16-byte random salt per user and a 64-byte derived key (`N=16384`, `r=8`, `p=1`).
- Timing-safe password verification.
- A dummy hash is checked for unknown emails to reduce account-enumeration timing differences.
- Failed attempts are limited to **5 per account / 15 minutes**, with a persisted `lockedUntil` lockout.
- Login attempts are also limited to **10 per IP / 15 minutes** and **5 per email hash / 15 minutes**.
- Expired lockouts start a fresh failure window.
- Sessions are HS256-signed JWT cookies with issuer, audience, expiry and a validated payload.
- Cookies are `HttpOnly`, `SameSite=Strict`, `Path=/` and `Secure` in production/HTTPS. Session lifetime defaults to 8 hours (`SESSION_TTL_HOURS`, capped at 24).
- The CSRF token is rotated on successful sign-in and cleared on sign-out.

### Request protections

- **CSRF:** double-submit cookie (`is247_csrf`, HttpOnly) plus the `x-csrf-token` header on every admin state change.
- **Origin:** state-changing admin and public form requests must have a matching `Origin`; requests without one are rejected.
- **SQL injection:** Prisma parameterised queries only; no raw SQL concatenation.
- **XSS:** React JSX escaping, server-side sanitisation of text fields, JSON-LD script escaping, no unsanitised `dangerouslySetInnerHTML`.
- **CSP:** per-request nonce, `strict-dynamic`, no inline scripts, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'`. `unsafe-eval` is development-only.
- **Headers:** `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, HSTS and no-store/noindex headers on admin/API responses.
- **Request size:** public forms and admin APIs enforce byte limits even when `Content-Length` is missing.
- **Rate limiting:** inquiry (5 / 10 min / IP), review (3 / hour / IP), login (IP + account). The in-memory limiter is suitable for a single Node instance; use Redis or a shared table for multi-instance deployments. Account lockout is persisted in the database (and therefore resets with the ephemeral demo database).
- **Spam controls:** honeypot field, signed minimum-time form token, optional Cloudflare Turnstile.
- **IP handling:** raw IPs are not logged or stored. A daily-keyed HMAC is used only as an in-memory rate-limit key.

### Environment and deployment

- Set `TRUST_PROXY=true` **only** when your reverse proxy overwrites `X-Forwarded-For`; otherwise leave it `false` so clients cannot spoof their IP.
- `NEXT_PUBLIC_SITE_URL` must be the real HTTPS origin in production. It controls canonical URLs, sitemap/robots and whether cookies are marked `Secure`.
- Set `NODE_ENV=production` for production builds.
- Never commit `.env`. Only `.env.example` is tracked.
- Use HTTPS. HSTS is enabled in the security headers.
- Rotate `SESSION_SECRET`, `FORM_TOKEN_SECRET`, the database password and the admin password before go-live.
- Re-running `npm run db:seed` after changing `ADMIN_PASSWORD` rotates the owner password (because the seed upserts the hash).

### UK GDPR notes

- The privacy policy is at `/privacy-policy`.
- Inquiry and review forms require an explicit privacy checkbox linking to the policy.
- Inquiry records store `privacyAcceptedAt`.
- Admin users can delete or anonymise inquiries; anonymisation removes name, phone, email, area, service and notes.
- Reviews are moderated before publication. New website reviews are stored with a shortened display name (first name + surname initial).
- Do not add analytics, advertising pixels or marketing cookies without reviewing the privacy notice and consent requirements.
- The documented retention periods are operational targets. If you add automated deletion, schedule it outside request handling and keep an audit trail.

---

## Pricing

The electrician rate card lives in `src/config/pricing.ts` and is rendered by `src/components/site/price-list.tsx`.

It appears on:

- The homepage (`/#prices`)
- The services page (`/services#prices`)
- Service detail sidebars
- A compact link on the contact page

Update the single `PRICE_ITEMS` array to change prices everywhere. The out-of-hours label is written as **6pm–12am** so the pre-booked evening rate reads consistently with the **12am–8am** night emergency rate.

---

## Data model

Prisma models map to these SQLite tables (SQLite stores enum-like fields as text; the app coerces them back to typed values):

- `admin_users` — email, scrypt password hash, name, role, failed attempts, lockout, created date.
- `services` — keyword slug, title, category, summary, description, SEO fields, image, active flag, sort order, updated date.
- `reviews` — shortened display name, rating, comment, source, approval flag, created date.
- `inquiries` — customer contact details, postcode/area, service slug, message, workflow status, internal notes, privacy acceptance, created date.
- `site_settings` — brand/legal name, phones, WhatsApp, email, address and coverage areas JSON.

The Prisma schema is at `prisma/schema.prisma`; the seed is at `prisma/seed.ts`.

> **Ephemeral data warning:** in the default demo mode the database exists only for the lifetime of the Node process. Inquiries, submitted reviews, admin edits and lockouts are lost on restart or redeploy. Treat it as a demo, not a system of record. Set `IS247_PERSISTENT_DB=true` with a durable `DATABASE_URL` before collecting real customer data.

### Useful SQL

These statements work against the SQLite database (for example with `npx prisma studio` or the `sqlite3` CLI):

```sql
-- Count live services
SELECT COUNT(*) FROM services WHERE isActive = 1;

-- Find unhandled inquiries without exposing them in logs
SELECT id, status, createdAt FROM inquiries WHERE status = 'new' ORDER BY createdAt;

-- Clear an admin lockout manually (only if necessary)
UPDATE admin_users
SET failedAttempts = 0, lockedUntil = NULL
WHERE email = 'ops@example.com';
```

---

## SEO checklist

- `NEXT_PUBLIC_SITE_URL` is the production origin.
- Old `/service-1` … `/service-18` URLs return **301** to their descriptive counterparts.
- `/privacy` redirects to `/privacy-policy`; `/feed` and `/services/feed` redirect to normal pages.
- Metadata titles are under 60 characters and descriptions are 145–155 characters.
- `sitemap.xml` includes the homepage, About, Services, Reviews, Contact Us, Privacy Policy and every active service.
- Hidden/deleted services disappear from the sitemap and return 404.
- `robots.txt` excludes `/api/`, `/ops-portal/` and `/admin/`, and never advertises a custom login path.
- JSON-LD uses the NAP settings from the database, so header, footer, contact page and schema stay consistent.

Run the local verification script if you keep it outside the repo, or use:

```bash
curl -I http://localhost:3000/service-1
curl http://localhost:3000/robots.txt
curl http://localhost:3000/sitemap.xml
```

---

## Production deployment

The default configuration needs **no database service**, so it can run on a free Node host. The trade-off is that all writes are ephemeral.

### Render (free demo, ephemeral database)

The repository includes `render.yaml`, a Render Blueprint that creates the web service with the correct build/start commands and environment variables.

1. Push the repository to GitHub or GitLab.
2. In Render, choose **New → Blueprint**, connect the repository and apply `render.yaml`.
3. When prompted, enter a strong `ADMIN_PASSWORD` (12+ characters). Render generates `SESSION_SECRET` and `FORM_TOKEN_SECRET` automatically.
4. Deploy. Render runs `npm ci --include=dev && npm run build`, starts with `npm start`, and health-checks `/`.
5. The first request creates and seeds the temporary SQLite database. No migration or seed command is needed.
6. Open `https://<your-service>.onrender.com/ops-portal/login` and sign in with `ADMIN_EMAIL` / `ADMIN_PASSWORD`. `/admin` still returns 404.
7. Until the custom domain is attached, change `NEXT_PUBLIC_SITE_URL` to the `*.onrender.com` URL. When `instantservices247.co.uk` points at Render, set it back to `https://instantservices247.co.uk`.
8. Render's free instances spin down after a period of inactivity. The first request afterwards is slower, and the ephemeral database is recreated, so inquiries and admin edits are lost.

For a manual service instead of the Blueprint, use:

- **Build command:** `npm ci --include=dev && npm run build`
- **Start command:** `npm start`
- **Health check path:** `/`
- **Environment:** the variables listed in `.env.render.example`.

`.env` is local-only and is not uploaded to Render. Use `.env.render.example` as the checklist for the Render dashboard; a local `.env.render` (gitignored) can hold the same values for copy/paste.

> Free hosts often run several instances or recycle them. Each instance gets its own temporary database, so inquiries and admin edits may appear and then vanish. This is acceptable for a demo but **not** for live customer inquiries.

### Persistent deployment (real inquiries)

To keep data, mount a persistent disk (Render Disks require a paid instance) and point `DATABASE_URL` at a file on that disk, then set `IS247_PERSISTENT_DB=true` and run the migration and seed once:

```bash
npm run db:deploy
npm run db:seed
```

The Prisma schema uses the SQLite provider. To use hosted Postgres or MySQL instead, change the datasource provider and regenerate the client before deploying.

If you also deploy to a platform with ephemeral instances, replace the in-memory rate limiter with Redis or a database-backed limiter before relying on per-IP limits.

---

## Troubleshooting

### `P1001: Can't reach database server`

- Check that `DATABASE_URL` points at a reachable SQLite file or hosted database.
- In ephemeral mode this should never happen; if it does, confirm `IS247_PERSISTENT_DB` is not set to `true` with a bad URL.
- For a hosted database, confirm the host, port and credentials and that the app host is allow-listed.

### `PrismaClientInitializationError` or "no such table"

The runtime bootstrap creates tables automatically. If it fails:

- Confirm the process can write to the temporary directory.
- Check the server logs for the bootstrap error.
- For persistent mode run `npm run db:push` (development) or `npm run db:deploy` (production) once.

### Data disappears after a restart

Expected in the default demo mode. Set `IS247_PERSISTENT_DB=true` and a durable `DATABASE_URL` if you need data to survive.

### Public site works but the admin says the database is unavailable

The public marketing pages deliberately fall back to static service/review data when the database is unavailable. The admin pages cannot. Fix the database connection, then reload the admin page.

### The admin login path returns 404

- Check `ADMIN_LOGIN_PATH` in `.env`.
- Restart the server after changing it.
- If a custom path is set, `/ops-portal/login` is intentionally hidden.

### Reviews do not appear publicly

New reviews are created with `isApproved = false`. Approve them in **Operations → Reviews**.

### Seed reruns do not duplicate content

Services and the admin account are upserted. Reviews are skipped when any review already exists. Settings are only created when the settings row is missing, so admin-edited NAP values are preserved.

### Password reset

Set a new `ADMIN_PASSWORD` in `.env` and run:

```bash
npm run db:seed
```

This updates the owner password hash. It signs out existing sessions only if you also rotate `SESSION_SECRET`.

---

## Project structure

```text
prisma/
  schema.prisma                 SQLite models (string enum fields)
  seed.ts                       Owner, services, reviews and settings
  migrations/                   Initial SQL migration
public/images/                  Brand and service imagery (clean kebab-case names)
src/
  app/
    (site)/                     Public pages
    api/inquiries/              Public inquiry endpoint
    api/reviews/                Public review endpoint
    api/[opsPrefix]/[...path]/  Protected admin API
    admin/                      Harmless /admin fallback
    ops-portal/                 Hidden login + dashboard
    sitemap.ts                  Dynamic sitemap
    robots.ts                   Dynamic robots policy
  components/
    admin/                      Dashboard managers
    forms/                      Inquiry, review and Turnstile UI
    site/                       Header, footer, pricing, quote and reviews
    ui/                         Shared icons and presentation
  config/
    site.ts                     Central NAP and site defaults
    pricing.ts                  Electrician rate card
  data/                         Canonical service and review seed data
  lib/
    content.ts                  DB reads with safe fallbacks
    seo.ts                      Metadata helpers
    structured-data.ts          JSON-LD schema
    validation/                 Zod schemas and sanitisation
    security/                   Auth, CSRF, rate limits, tokens and sessions
  middleware.ts                 CSP, admin hiding, redirects and headers
next.config.ts                  Redirects and security headers
```

---

## License and ownership

The site content, brand assets and business data belong to **Instant Services 247 LTD**. Review the privacy notice and hosting contracts before launch, and keep the admin credentials out of source control.
