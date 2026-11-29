---
name: vibe-code-security-checklist
description: Pre-production security checklist for AI-generated ("vibe coded") web/mobile apps, in two parts (Part 1 fundamentals, Part 2 vibe-coding-specific traps). Use this skill whenever the user asks to review, audit, or prepare an app for production/deployment. Walk through every item below, check the codebase against each one, and report what's missing before giving a go-ahead to deploy.
---

# Vibe Code Security Checklist — Before Production

This checklist serves as a pre-deployment security gate:
1. Review every category in Part 1 and Part 2 against the current codebase.
2. Flag any item that is missing, misconfigured, or unverifiable.
3. Fix what can be remediated directly (e.g., secrets, security headers, CORS, server-side validation, rate limiting).
4. For items requiring external setup (e.g., WAF, hosting 2FA, DNS records), provide clear steps.
5. Never mark the app "production-ready" unless every applicable item has been audited and hardened.

---

# Part 1 — The Fundamentals

## 🔑 Secrets & Configuration
- [ ] Move all API keys, tokens, and credentials to environment variables (never hardcoded)
- [ ] Add `.env` (and any secret files) to `.gitignore` — confirm it was never committed in git history
- [ ] Enforce HTTPS / valid SSL certificate on all environments
- [ ] Remove default or test accounts/credentials before launch

## 🛡️ Input & Injection Protection
- [ ] Sanitize all user inputs (forms, query params, headers)
- [ ] Use parameterized queries / ORM methods only — never raw string-concatenated SQL (blocks SQL Injection)
- [ ] Validate and escape all output rendered back to the page (blocks XSS)
- [ ] Test for Broken Access Control / IDOR (can a user access another user's data by changing an ID?)

## 🔐 Auth, Sessions & Access
- [ ] Enforce strong password rules on signup/reset
- [ ] Hash passwords properly (bcrypt/argon2/ASP.NET Identity PBKDF2 — never store plain text)
- [ ] Add CAPTCHA / rate limits on public-facing forms (signup, login, contact)
- [ ] Set rate limiting on login and other sensitive endpoints (blocks brute force)
- [ ] Set session timeout and secure cookie/token flags (HttpOnly, Secure, SameSite)
- [ ] Enable 2FA on hosting, admin, and deployment accounts
- [ ] Restrict/hide the admin panel (role authorization on all admin endpoints)
- [ ] Give database users least-privilege permissions only
- [ ] Restrict database access by IP where possible

## 🌐 Network & Server Config
- [ ] Set CORS policy explicitly (only allow your real domains, never wildcard `*` with credentials)
- [ ] Add security headers (CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, etc.)
- [ ] Disable directory listing on the server
- [ ] Set up a Web Application Firewall (WAF) in front of the app (e.g., Cloudflare)

## 📁 Files & Uploads
- [ ] Restrict file uploads by type and size
- [ ] Scan uploaded files for malware before accepting them
- [ ] Encrypt sensitive data at rest (database fields, stored files)

## 📊 Monitoring & Recovery
- [ ] Set up automated backups (and test restoring one)
- [ ] Keep all dependencies/packages updated (check for known CVEs)
- [ ] Disable verbose/debug error messages in production (no stack traces shown to users)
- [ ] Log errors internally without exposing internals to the end user
- [ ] Set up uptime and security monitoring with alerts
- [ ] Have a written incident response plan ready

---

# Part 2 — Vibe-Coding Traps

## 🗝️ Keys & Build Output
- [ ] Only the public/anon key is allowed in frontend code — secret keys must live on the server only
- [ ] Search the built frontend bundle for secrets, and disable source maps in production
- [ ] Rotate any key that was ever pasted into an AI chat or committed

## 🗄️ Database & Storage
- [ ] Access control enabled on all database endpoints
- [ ] Storage buckets are private by default; serve files via secure URLs

## 🚪 Authorization & Business Logic
- [ ] Every API route checks permissions on the server — hiding a button in the UI is not access control
- [ ] Whitelist the fields users are allowed to send (mass assignment protection): prevent setting `role: "Admin"` or `price: 0` in request body
- [ ] Payments & Pricing: verify signatures, calculate prices and amounts server-side only
- [ ] Password reset links are single-use, expire quickly, and return generic messages
- [ ] Validate redirect URLs (no open redirect) and server-fetched URLs (SSRF protection)

## 💸 Abuse & Cost Control
- [ ] Rate-limit and cap spending on paid third-party APIs (AI/LLM, SMS, email)
- [ ] If the app uses an LLM: treat user input and model output as untrusted (prompt injection defense)

## 🧩 AI-Generated Code Hygiene
- [ ] Verify every dependency actually exists and is legitimate; commit the lockfile
- [ ] Review leftover debug routes, test endpoints, and seed data
- [ ] Set SPF, DKIM, and DMARC on your sending domain so nobody can spoof emails from it
