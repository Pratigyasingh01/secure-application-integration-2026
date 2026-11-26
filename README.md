# Secure Application Integration — Capstone

A polished full-stack internship application portal built with React, Express, SQLite, and Zod. This capstone builds on the integration milestone and documents product decisions, reliability, security, and quality assurance.

## Features
- Responsive application portal with live API list and status filtering
- Application form with browser-side and authoritative server-side validation
- Loading, empty, error, retry, submitting, and success states
- Structured JSON request logs that avoid applicant PII
- Liveness and database-readiness health endpoints
- Rate limiting, Helmet security headers, CORS allowlist, bounded request bodies
- Parameterized SQL queries and minimal list response fields
- Automated API regression tests and release QA checklist

## Quick start
Requirements: Node.js 20+ and npm.

```bash
npm install
cp .env.example .env
npm run dev
```

Frontend: `http://localhost:5173`  
API: `http://localhost:4000/api`  
Health: `http://localhost:4000/api/health`  
Readiness: `http://localhost:4000/api/health/ready`

## Quality commands

```bash
npm test
npm run build
npm audit
```

The automated tests are included but must be executed in your environment. Attach the actual output to your submission; do not report tests, Lighthouse, or accessibility scans as passed until they have been run.

## Project map
- `client/` — responsive React/Vite frontend
- `server/` — Express API, SQLite data access, validation, structured logging, tests
- `docs/engineering-decisions.md` — architecture and product trade-offs
- `docs/quality-assurance.md` — accessibility, performance, security, and regression plan
- `docs/test-report.md` — API test coverage and manual verification
- `docs/security-checklist.md` — security checklist
- `docs/walkthrough-script.md` — recording outline

## Deployment configuration
Deploy the frontend and API separately or together behind a reverse proxy. Set:
- `CLIENT_ORIGIN` to the exact deployed frontend origin
- `DATABASE_FILE` to a persistent writable disk path
- `PORT` to the platform-provided port
- `VITE_API_URL` at frontend build time to the deployed API base URL ending in `/api`

Use HTTPS and synthetic demo records only. Do not publish real applicant personal information.

## Proof links — fill after publishing
- GitHub repository: `https://github.com/YOUR-USERNAME/secure-application-integration`
- Live application: `ADD_DEPLOYED_FRONTEND_URL`
- API health: `ADD_DEPLOYED_API_URL/api/health`
- Walkthrough video: `ADD_UNLISTED_VIDEO_URL`
- CI/test evidence: `ADD_CI_RUN_URL`

## Publish the single proof link
Create a public GitHub repository named `secure-application-integration`, upload the project contents, and use that repository URL as the one proof link if the portal accepts a repository. Add the live app and walkthrough URLs above after deploying/recording. This workspace can prepare the repository contents, but cannot create a GitHub repository, deploy a live service, or record a video in your accounts.
