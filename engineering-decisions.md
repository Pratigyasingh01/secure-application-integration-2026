# Engineering decisions

## Product and user journey
The portal is organized around two clear tasks: review recent opportunities/applications and submit an internship application. The form gives immediate field-level feedback, preserves a clear submitting state, confirms success, and refreshes the list. API failures have a visible retry path. Layout changes to a single-column form on small screens.

## Architecture
- React/Vite provides a small client bundle and a straightforward local developer workflow.
- Express exposes a versioned `/api` namespace.
- SQLite keeps the demo reproducible without a separate database server; the data layer can be replaced with a managed database for production.
- Zod schemas are applied independently in browser and server code. The server is authoritative.

## Reliability and operations
- `/api/health` is a liveness endpoint.
- `/api/health/ready` performs a database query and reports readiness.
- JSON request logs include method, route, status, duration, and created record ID. Applicant names, emails, and messages are deliberately excluded.
- The frontend distinguishes loading, empty, error, retry, submitting, and success states.

## Security
Helmet, CORS allowlisting, rate limiting, bounded JSON payloads, strict schema validation, minimal response fields, and parameterized SQL reduce common application risks. Production still needs HTTPS, authentication/authorization for private records, managed secrets, backups, monitoring, and trusted proxy configuration.

## Trade-offs and next steps
SQLite and seeded records make evaluation simple, but are not a substitute for a production data platform. The public demo should use synthetic data only. A production release should add authentication, CSRF strategy if cookie sessions are introduced, audit retention policy, database migrations, and automated dependency scanning.
