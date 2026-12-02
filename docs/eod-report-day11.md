# EOD Report: Day 11, API Testing and Quality Assurance

**Date:** 30 Nov 2026
**Branch:** `test/day11-api-testing`
**Repository:** <paste GitHub repo / branch link here>

## Tasks completed
- Reviewed HTTP methods (GET, POST, PUT/PATCH, DELETE) and status codes (200, 201, 204, 400, 401, 403, 404, 409, 500).
- Created the Postman collection `support25test` with folders: Authentication, Users, Tickets, Comments.
- Set up the Postman environment `SupportDesk Local (Day 10)` with `baseUrl`, tokens and ID variables.
- Wrote and ran positive and negative tests, including invalid input, missing fields and authentication failures.
- Validated status codes, response bodies and error messages (not only the status).
- Documented bugs in `docs/bug-report.md`.

## APIs tested
- `POST /auth/login`
- `GET /users`, `GET /users/:id`, `PATCH /users/:id`
- `GET /tickets`, `POST /tickets`, `GET /tickets/:id`, `PATCH /tickets/:id`, `DELETE /tickets/:id`
- `POST /tickets/:id/comments`

## Total test cases written
30 (see `docs/api-test-cases.md`)

## Test cases passed
<fill after running the collection>

## Test cases failed
<fill after running the collection>

## Bugs identified
- BUG-001: `GET /users` returned 404 because the Users routes were missing (fixed by adding `users.routes.ts`).
- <add others from docs/bug-report.md>

## Challenges faced
- Chaining variables between requests (tokens, `ticketId`).
- `requireRole` typing errors when adding the Users routes.
- Preparing admin, agent and customer test data for authorization checks.

## Pending tasks
- Remaining comment tests (edit and delete).
- Run the collection with Newman for an automated report.
- Re-test after bug fixes.

## Deliverables
| Item | Location |
|---|---|
| Postman collection | `apps/api/postman/support25test.postman_collection.json` |
| Postman environment | `apps/api/postman/SupportDesk-Local.postman_environment.json` |
| Test cases | `docs/api-test-cases.md` |
| Bug report | `docs/bug-report.md` |
| Screenshots | `docs/screenshots/` |
| EOD report | `docs/eod-report-day11.md` |