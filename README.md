# SkyNet — Admin Console (Phase 3)

Separate Next.js 14 app for internal SkyNet staff. Runs on its own port
(3001 by default) and talks to the same NestJS API as the public site,
using the `/v1/admin/*` routes added in Phase 2 (role-gated to
`ADMIN`/`STAFF`).

## What's built

- **Login** — calls `/v1/auth/login`, then blocks entry client-side unless
  the returned user's role is `ADMIN` or `STAFF`. Real enforcement is
  server-side: every `/admin/*` route is behind `@Roles(ADMIN, STAFF)` (and
  role-changes specifically behind `ADMIN`-only) in the API.
- **Overview** — one call to `/admin/analytics/overview` (users, wallet
  balance total, purchase volume/count, resellers, affiliates, open
  tickets, 24h transaction count) rendered as stat cards, with a loading
  skeleton and error state.
- **Users** — search by name/email/phone, suspend/unsuspend, change role
  inline. Every action calls a real, audited API endpoint.
- **Service Pricing** — add/update retail & reseller pricing per service +
  provider (upsert on the same slug+provider pair).
- **Resellers** — view applications, approve wholesale access (issues an
  API key and applies the wholesale discount server-side).
- **Affiliates** — read-only view of referral counts, commission rate,
  earnings and pending payout per affiliate.
- **Support Tickets** — filter by status, update status inline. These are
  the same tickets created by the public site's contact form.
- **Audit Logs** — `ADMIN`-only. `STAFF` accounts get a clear, styled
  restricted message instead of an empty table or a raw 403 — the API
  returns `{ restricted: true, message }` rather than an error, and the
  page renders that message directly.
- Session stored client-side (`localStorage`) as this is a real deployed
  app, not a claude.ai artifact — that restriction doesn't apply here.
  `apiFetch` clears the session and redirects to `/login` on any 401.

## What's not built yet

- No pagination UI on the Users table (the API supports `?page=`, the
  frontend always requests page 1 — trivial to wire up a "load more" once
  user volume warrants it).
- No wallet-adjustment tool (manually crediting/debiting a user's wallet
  as a support action) — deliberately left out rather than added quickly,
  since a manual balance-adjustment tool needs its own audit/approval
  design in a fintech context, not a quick add.
- No charts on the overview page (recharts is installed and ready — the
  stat cards were prioritized first since they answer "is everything
  healthy" faster than a chart does).

## Getting started

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_API_URL
npm run dev -- -p 3001
```

## Deployment

Deploys to Vercel/Render/Railway like the main site — just run it as a
second project pointed at the same API, ideally on a subdomain like
`admin.skynetng.com`, and put it behind your own network/IP restriction or
SSO in front of Next.js if you want a second layer beyond the app's own
role check.
