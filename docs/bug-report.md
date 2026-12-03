# SupportDesk API Bug Report (Day 11)

- **Tester:** Sayali
- **Date:** 30 Nov 2026
- **Environment:** Local (`http://localhost:3000`), Express + Prisma + PostgreSQL (Docker)
- **Tool:** Postman collection `support25test`

## Bug summary

| Bug ID | Title | Severity | Test case | Status |
|---|---|---|---|---|
| BUG-001 | `/users` endpoints missing: `GET /users` returns 404 | Medium | TC-09 | Fixed (Users module added) |
| BUG-002 | (add if found) | | | |

---

## BUG-001: `/users` endpoints missing, `GET /users` returns 404

- **Severity:** Medium
- **Priority:** Medium
- **Endpoint / Method:** `GET /users`
- **Test case ID:** TC-09
- **Environment:** Local

**Steps to reproduce**
1. Log in as admin (`POST /auth/login`) and save `adminToken`.
2. Send `GET {{baseUrl}}/users` with `Authorization: Bearer {{adminToken}}`.

**Request body:** none

**Expected result:** `200 OK` with a list of users in `data` (no password fields) and pagination info in `meta`.

**Actual result:** `404 Not Found`

```json
{
  "data": null,
  "error": { "code": "NOT_FOUND", "message": "Route not found: GET /users" },
  "meta": {}
}
```

**Root cause:** `app.ts` registered only `/health`, `/auth`, `/tickets` and `/tickets/:ticketId/comments`. No `/users` router was mounted.

**Resolution:** Added `src/routes/users.routes.ts` (admin-only `GET /users` and `GET /users/:id`, selecting only public fields) and mounted it in `app.ts` with `app.use('/users', userRoutes)`.

**Verification:** Re-ran TC-09 to TC-12 after the fix. (Fill in results.)

**Screenshot:** `screenshots/bug-001-before.png`, `screenshots/bug-001-after.png`

---

## BUG-002 (template)

- **Severity:** Critical / High / Medium / Low
- **Priority:**
- **Endpoint / Method:**
- **Test case ID:** TC-xx
- **Environment:** Local

**Steps to reproduce**
1.
2.
3.

**Request body**
```json

```

**Expected result:**

**Actual result:**

```json

```

**Impact:**

**Suggested fix:**

**Screenshot:** `screenshots/bug-002.png`

---

## What to check for in every response

- Wrong status code (a validation failure returning 500 or 200, creation returning 200 instead of 201).
- `password` or `passwordHash` in any response, or stack traces in error bodies.
- Broken authorization (a customer reading, updating or deleting another user's ticket).
- 200 returned but the data not actually changed (always confirm with a follow-up GET).
- Error responses not following the `{ data, error, meta }` envelope.
- Pagination accepting invalid values such as `limit=-1` or `page=0`.