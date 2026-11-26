# Short security checklist

- [x] Helmet adds standard security response headers.
- [x] CORS is restricted to the configured frontend origin.
- [x] API requests are rate-limited (100 requests per 15 minutes per IP).
- [x] JSON request bodies are size-limited to 10 KB.
- [x] Server validates types, formats, lengths, and rejects unknown fields.
- [x] Client validation improves usability; server validation remains authoritative.
- [x] SQL queries use prepared statements and bound parameters.
- [x] List endpoint returns only fields needed by the UI, not applicant email/message.
- [x] Generic error responses avoid exposing stack traces or internal details.
- [x] Environment configuration and local database files are excluded from Git.
- [ ] Before production: use HTTPS, set a production-specific CORS origin, configure trusted proxy/IP handling for rate limiting, add authentication/authorization for private records, backups, monitoring, and a managed database.
