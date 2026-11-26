# Test report

## Automated test coverage

Run `npm test` from the repository root. The API test suite uses Node's test runner and Supertest.

| Test | Expected result |
|---|---|
| Health endpoint | HTTP 200 and `{ status: "ok" }` |
| List applications | HTTP 200; list data excludes private email/message fields |
| Valid application | HTTP 201 and newly created pending record |
| Invalid email / short message | HTTP 400 with field-level validation errors |
| Unsupported status filter | HTTP 400 |
| Security headers | Helmet headers are present |
| Untrusted CORS origin | No allow-origin header for the untrusted origin |

## Manual verification

1. Start the app with `npm run dev`.
2. Confirm the application list first shows a loading state, then API records.
3. Stop the API and reload: the UI should show a clear error and Retry button.
4. Restart the API and select Retry: records should load.
5. Submit an invalid email or short message: browser-side errors should appear and no request should be sent.
6. Submit valid values: the form should show success and the new application should appear.
7. Send more than 100 API requests within 15 minutes from one IP: the API should return HTTP 429.

## Execution note

The tests are included in the repository but were not executed in this file-generation environment. Run the commands above after installing dependencies to produce the local pass/fail output for your submission.
