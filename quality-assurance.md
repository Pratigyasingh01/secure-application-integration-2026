# Quality assurance and release evidence

## Automated regression suite
Run `npm install` and `npm test` from the repository root. The Node test runner and Supertest cover:
- API liveness and database readiness
- list response shape and private-field minimization
- valid application creation
- invalid email and short-message rejection
- unsupported filter rejection
- Helmet security headers
- CORS origin allowlist behavior
- parameterized search behavior
- structured event logging without applicant email in log output

**Evidence status:** test cases are implemented in `server/test/api.test.js`; execute them in the target environment and attach the terminal output or CI run URL before claiming a passing run.

## Manual accessibility checks
- Navigate the entire form with keyboard only.
- Confirm every input has a programmatic label.
- Confirm validation and status feedback are announced by screen readers (`role=status` / `role=alert`).
- Check visible focus, color contrast, zoom to 200%, and narrow viewport layout.
- Run Lighthouse Accessibility and an axe browser scan; record the results in the release PR.

## Performance checks
- Build production assets using `npm run build`.
- Run Lighthouse against the deployed frontend on mobile and desktop.
- Record Performance, Accessibility, Best Practices, SEO, LCP, INP, and CLS scores in the release notes.
- Inspect bundle size and network requests; avoid claiming a score until a real run is attached.

## Security checks
- Verify the API rejects invalid fields and oversized JSON bodies.
- Verify CORS denies an unapproved origin.
- Verify Helmet headers and the rate-limit response.
- Confirm logs contain no applicant PII and no secrets are committed.
- Run `npm audit` and resolve or document applicable findings before production.

## Release evidence checklist
- [ ] `npm test` output attached
- [ ] `npm run build` completes successfully
- [ ] Lighthouse report attached (mobile + desktop)
- [ ] Accessibility scan results attached
- [ ] `npm audit` reviewed
- [ ] Live frontend and API health URLs checked
- [ ] Walkthrough video recorded and link added to README
