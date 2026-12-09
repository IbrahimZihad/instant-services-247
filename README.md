# Instant Services 247

Full-stack rebuild of [instantservices247.co.uk](https://instantservices247.co.uk/) for **Instant Services 247 LTD** — a 24/7 emergency and planned electrical service across London.

The site is built with Next.js App Router, TypeScript, Tailwind CSS, Prisma and MySQL. It includes a hidden operations portal, UK GDPR controls, public inquiry/review forms, a managed service catalogue and SEO/NAP data driven from a single source of truth.

---

## Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 App Router + React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 3 |
| Database | MySQL 8 |
| ORM | Prisma 6 |
| Validation | Zod |
| Auth | Custom scrypt + signed JWT session cookie (`jose`) |
| Deployment | Any Node.js 20+ host with MySQL 8 (Vercel, VPS, managed Node) |

---

## What is included

### Public website

- Home, About, Services, service detail pages, Reviews, Contact Us and Privacy Policy.
- All 18 emergency/standard electrical services with descriptive keyword slugs.
- Click-to-call for both numbers: `+44 7537 858862` and `+44 7862 796275`.
- WhatsApp click-to-chat with pre-filled emergency/quote messages.
- Inquiry form and moderated review submission form.
- Current electrician price list on the homepage, services page and service detail sidebars, with a compact link from the contact page.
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

- Centralised business information in `src/config/site.ts`, merged with the `site_settings` MySQL row.
- Descriptive service slugs and permanent 301 redirects from `/service-1` … `/service-18`.
- Self-referencing canonical URLs, Open Graph/Twitter metadata and keyword-rich titles/descriptions (titles under 60 characters, descriptions 145–155 characters).
- Dynamic `sitemap.xml` from active database services and `robots.txt` that excludes admin and API paths.
- `Electrician` / `LocalBusiness` and `AggregateRating` JSON-LD on the homepage, with `Service` and `BreadcrumbList` schema on service pages.
- Conflicting legacy domain/email references (`instantservices365.co.uk`, personal `@gmail.com`) removed.

---

## Requirements

- Node.js **20 or newer**
- npm **10 or newer**
- MySQL **8.0 or newer**
- A local or hosted MySQL database

---

## Local setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create the MySQL database and application user

Run as a MySQL administrator:

```sql
CREATE DATABASE instant_services_247
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

CREATE USER 'is247_user'@'127.0.0.1'
  IDENTIFIED WITH caching_sha2_password BY 'replace-with-a-strong-database-password';

GRANT ALL PRIVILEGES ON instant_services_247.* TO 'is247_user'@'127.0.0.1';
FLUSH PRIVILEGES;
```

If you connect through `localhost` rather than `127.0.0.1`, create the matching account too:

```sql
CREATE USER 'is247_user'@'localhost'
  IDENTIFIED WITH caching_sha2_password BY 'replace-with-a-strong-database-password';
GRANT ALL PRIVILEGES ON instant_services_247.* TO 'is247_user'@'localhost';
FLUSH PRIVILEGES;
```

**MySQL auth note:** Prisma works with MySQL 8's default `caching_sha2_password`. If you see `Unknown authentication plugin: sha256_password`, the account was created with the legacy `sha256_password` plugin. Recreate or alter the application user with `caching_sha2_password`:

```sql
ALTER USER 'is247_user'@'127.0.0.1'
  IDENTIFIED WITH caching_sha2_password BY 'replace-with-a-strong-database-password';
```

### 3. Create `.env`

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
DATABASE_URL="mysql://is247_user:replace-with-a-strong-database-password@127.0.0.1:3306/instant_services_247"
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

### 4. Create the schema and seed data

For a fresh local database:

```bash
npm run setup
```

This runs `prisma generate`, `prisma db push` and the seed script. The seed:

- Creates or updates the owner admin account from `ADMIN_EMAIL`, `ADMIN_NAME` and `ADMIN_PASSWORD`.
- Upserts all services from `src/data/services.ts`.
- Seeds reviews only when the `reviews` table is empty.
- Seeds the `site_settings` row only if it does not already exist.

For production, use the committed SQL migration instead of `db push`:

```bash
npm run db:generate
npm run db:deploy
npm run db:seed
```

The initial migration is in `prisma/migrations/20261209000000_init/migration.sql`.

### 5. Run locally

```bash
npm run dev
```

Open `http://localhost:3000`.

Operations sign-in:

- Default URL: `http://localhost:3000/ops-portal/login`
- Credentials: the `ADMIN_EMAIL` / `ADMIN_PASSWORD` values used when seeding.
- Change the credentials before any public deployment.

> `ADMIN_PASSWORD` must be at least 12 characters for seeding, and the login form accepts up to 200 characters. Use a password manager and a unique value.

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
- **Rate limiting:** inquiry (5 / 10 min / IP), review (3 / hour / IP), login (IP + account). The in-memory limiter is suitable for a single Node instance; use Redis or a shared table for multi-instance deployments. Account lockout is persisted in MySQL.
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

Prisma models map to these MySQL tables:

- `admin_users` — email, scrypt password hash, name, role, failed attempts, lockout, created date.
- `services` — keyword slug, title, category, summary, description, SEO fields, image, active flag, sort order, updated date.
- `reviews` — shortened display name, rating, comment, source, approval flag, created date.
- `inquiries` — customer contact details, postcode/area, service slug, message, workflow status, internal notes, privacy acceptance, created date.
- `site_settings` — brand/legal name, phones, WhatsApp, email, address and coverage areas JSON.

The Prisma schema is at `prisma/schema.prisma`; the seed is at `prisma/seed.ts`.

### Useful SQL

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

1. Provision MySQL 8 and create the database/user with `caching_sha2_password`.
2. Set all production environment variables (`NEXT_PUBLIC_SITE_URL=https://instantservices247.co.uk`).
3. Install dependencies with `npm ci`.
4. Run `npm run db:deploy` to apply the committed migration.
5. Run `npm run db:seed` once to create the admin account and initial content, or import existing data.
6. Run `npm run build`.
7. Start with `npm run start` behind HTTPS and a trusted reverse proxy.
8. Set `TRUST_PROXY=true` only if the proxy overwrites `X-Forwarded-For`.
9. Confirm `/admin` returns 404 when signed out, `robots.txt` does not reveal the login path, and security headers are present.
10. Change the default admin password and consider a custom `ADMIN_LOGIN_PATH`.

If you deploy to a platform with ephemeral instances, replace the in-memory rate limiter with Redis or a database-backed limiter before relying on per-IP limits.

---

## Troubleshooting

### `Unknown authentication plugin: sha256_password`

The MySQL account uses a legacy auth plugin. Recreate/alter the app user with `caching_sha2_password` (see above).

### `P1001: Can't reach database server`

- Check MySQL is running.
- Confirm the host/port in `DATABASE_URL`.
- Confirm the database user can connect from the app host.
- Do not use the MySQL `root` account for the app.

### Public site works but the admin says the database is unavailable

The public marketing pages deliberately fall back to static service/review data when MySQL is down. The admin pages cannot. Fix the database connection, then reload the admin page.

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
  schema.prisma                 MySQL models and enums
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
