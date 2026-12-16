# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in this repository (such as exposed credentials, XSS, or API validation bypasses), please avoid opening a public GitHub issue with exploit details.

Instead, report the issue directly to the CGR Minerals engineering desk at `info@cgrminerals.com` with:

- A clear description of the vulnerability and affected route or module
- Steps to reproduce or proof-of-concept details
- Potential impact assessment

## Environment & Secrets Handling

- Never commit `.env*` files containing live API keys (only `.env.example` is tracked).
- Server-only credentials (`RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `INQUIRY_TO_EMAIL`) are read exclusively inside `src/config/env.ts` on the server.
