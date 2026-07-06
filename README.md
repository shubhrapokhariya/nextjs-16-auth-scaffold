# Next.js 16 Auth Scaffold

A minimal, production-correct session authentication scaffold for Next.js 16. Built from scratch with server actions, signed JWT cookies, bcrypt, and raw Postgres. No auth library. No ORM. No magic. Just the wiring.

**Live demo:** [nextjs-16-auth-scaffold.shubhra.dev](https://nextjs-16-auth-scaffold.shubhra.dev)

**Need OAuth, email verification, roles, and an admin panel?** See the [Next.js 16 Auth Kit](https://shubhra.dev/products/nextjs-16-auth-kit), which builds on the same session model this scaffold uses.

---

## What is included

- Email and password login with bcrypt password hashing (12 salt rounds)
- Signed JWT sessions in an httpOnly cookie using jose
- `proxy.ts` doing a fast cookie-presence check on protected routes
- `dashboard/layout.tsx` doing real JWT verification for every route under `/dashboard`
- A dev-only register page so you can test the full flow without touching SQL
- Login and register forms using `useActionState` with real error display
- `lib/env.ts` validating required env vars at startup, not at runtime
- Strict TypeScript throughout, no `any` types
- RLS enabled on the database table by default

## What is not included

- OAuth providers (Google, GitHub)
- Email verification
- Password reset
- Rate limiting on the register or login routes
- Roles or permissions
- An admin panel

The register page is intentionally minimal and includes a visible warning banner. It exists so you can test the full flow immediately without touching SQL. For a production-ready register flow with email verification and rate limiting, see the [Auth Kit](https://shubhra.dev/products/nextjs-16-auth-kit).

All of the above are in the [Next.js 16 Auth Kit](https://shubhra.dev/products/nextjs-16-auth-kit).

---

## Folder structure

```
nextjs-16-auth-scaffold/
├── proxy.ts                    Edge gate: cookie presence check
├── schema.sql                  Database schema
├── .env.example                Required environment variables
│
├── app/
│   ├── layout.tsx              Root layout with metadata
│   ├── page.tsx                Homepage
│   ├── globals.css             Design tokens and global styles
│   ├── robots.ts               Search engine rules
│   ├── sitemap.ts              XML sitemap
│   │
│   ├── login/
│   │   ├── page.tsx            Login form
│   │   └── actions.ts          Login server action
│   │
│   ├── logout/
│   │   └── actions.ts          Logout server action
│   │
│   ├── register/
│   │   ├── page.tsx            Dev-only register form
│   │   └── actions.ts          Register server action
│   │
│   └── dashboard/
│       ├── layout.tsx          Real auth guard: JWT verification
│       └── page.tsx            Protected page
│
├── lib/
│   ├── auth/
│   │   ├── constants.ts        Shared cookie name constant
│   │   ├── session.ts          JWT session: create, verify, delete
│   │   └── password.ts         bcrypt hash and compare
│   ├── db/
│   │   └── index.ts            Pooled Postgres connection and queries
│   └── env.ts                  Startup env validation
│
└── types/
    └── auth.ts                 Shared TypeScript types
```

---

## Stack

| Package       | Purpose                                                  |
| ------------- | -------------------------------------------------------- |
| `next@^16`    | App Router, server actions, proxy.ts                     |
| `jose@^5`     | JWT signing and verification                             |
| `bcryptjs@^2` | Password hashing                                         |
| `pg@^8`       | Direct Postgres connection, no ORM                       |
| `server-only` | Prevents auth modules from leaking to the browser bundle |

---

## Architecture

```
proxy.ts                    Fast gate: checks cookie presence, redirects to /login
app/dashboard/layout.tsx    Real guard: decodes JWT, verifies signature, redirects if invalid
lib/auth/session.ts         Owns all cookie reads and writes
lib/auth/password.ts        Hashes and compares passwords
lib/auth/constants.ts       Shared cookie name constant
lib/db/index.ts             Pooled Postgres connection and user queries
lib/env.ts                  Validates required env vars at startup
app/login/actions.ts        Login server action
app/logout/actions.ts       Logout server action
app/register/actions.ts     Dev-only register server action
```

### proxy.ts and layout.tsx split

`proxy.ts` runs on the edge before the request reaches your server. It does one cheap check: does the session cookie exist? If not, redirect immediately. No JWT decoding, no database hit.

`app/dashboard/layout.tsx` does the real verification: decodes the JWT, verifies the signature against your secret, checks expiry, and confirms the payload shape. This is the layered pattern Next.js recommends.

### Unified error messages

"Invalid email or password" is returned for both a missing user and a wrong password. This prevents attackers from testing which email addresses are registered.

### Startup env validation

`lib/env.ts` validates `DATABASE_URL` and `JWT_SECRET` at module load time. If either is missing the app throws immediately on startup with a clear message instead of a cryptic runtime error deep inside a query.

---

## Security

- `httpOnly` cookies: JavaScript cannot read the session token, blocking XSS theft
- `secure` in production: cookies only sent over HTTPS
- `sameSite: "lax"`: standard CSRF mitigation for session cookies
- Parameterized SQL via `pg`: no injection vectors
- `server-only` guard: build fails if auth modules are imported client-side
- RLS enabled on `auth_scaffold_users`: blocks Supabase REST API exposure even with no policies defined
- `CHECK (email = lower(email))` constraint: bad inserts fail loudly at the database level

---

## Setup

### 1. Clone and install

```bash
git clone https://github.com/shubhrapokhariya/nextjs-16-auth-scaffold.git
cd nextjs-16-auth-scaffold
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Fill in `.env`:

```
DATABASE_URL=postgresql://user:password@host:5432/dbname
JWT_SECRET=your-secret-here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Generate a secure JWT secret:

```bash
openssl rand -base64 32
```

### 3. Run the schema

**Supabase:** paste `schema.sql` into the Supabase SQL Editor and run it. The `pgcrypto` extension is enabled by default.

**Plain Postgres:**

```bash
psql "$DATABASE_URL" -c "CREATE EXTENSION IF NOT EXISTS pgcrypto;"
psql "$DATABASE_URL" -f schema.sql
```

### 4. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), click "Try the demo," register an account, and walk through the full flow.

---

## Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/shubhradev/nextjs-16-auth-scaffold)

Set these environment variables in your Vercel project settings:

- `DATABASE_URL`
- `JWT_SECRET`
- `NEXT_PUBLIC_APP_URL` (your production URL, e.g. `https://nextjs-16-auth-scaffold.shubhra.dev`)

---

## Known issues

**Cloudflare Proxy (orange-cloud ON):** A confirmed bug in Next.js 16 causes `proxy.ts` to be silently ignored when deployed behind Cloudflare with proxying enabled. The `dashboard/layout.tsx` guard still protects your routes since it runs on your server, not at the edge, but the fast redirect in `proxy.ts` will not fire. Track the issue at [github.com/vercel/next.js/issues/86122](https://github.com/vercel/next.js/issues/86122).

**Windows 11 with `next start`:** A separate confirmed bug causes `proxy.ts` to not execute on Windows 11 when running `next build && next start`. Development with `next dev` is unaffected. Track it at [github.com/vercel/next.js/issues/85243](https://github.com/vercel/next.js/issues/85243).

---

## Requirements

- Node.js 20.9 or later
- Next.js 16.x

## Version notes

Built and tested against Next.js 16.2.9. Uses async `cookies()`, server actions, and `proxy.ts` for request interception, all current as of Next.js 16.

To update to the latest Next.js 16.x release:

```bash
npx next upgrade
```

This scaffold has not been tested against Next.js 17 or later. Check the [official upgrade guide](https://nextjs.org/docs/app/guides/upgrading) before assuming it works on a new major version.

---

## License

MIT, see `LICENSE`.

---

Built by [shubhra.dev](https://shubhra.dev)
