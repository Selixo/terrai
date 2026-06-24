# Security Policy

## Reporting Security Vulnerabilities

If you find a security vulnerability in Terrai, **do not create a public issue**.

Report it privately to: **kamil.naskret.dev@gmail.com**

We will respond within 48 hours. We will implement a fix and inform you before releasing the information publicly.

## Scope

Within the scope of responsible disclosure:

- terrai.pl web application
- API endpoints
- User data storage

Outside the scope:

- Third-party services (Supabase, Vercel, Cloudflare)
- Brute-force attacks (we have rate limiting)

## Security Standards

- Environment variables never go into the repository (`.env.local` in `.gitignore`)
- Server-side API keys (Route Handlers), never in the client
- Supabase Row Level Security on all tables
- Input validation via Zod on every endpoint
- HTTPS enforced in production
