# SupportDesk API Test Cases (Day 11)

- **Tool:** Postman (collection: `support25test`, environment: `SupportDesk Local (Day 10)`)
- **Base URL:** `http://localhost:3000`
- **Response envelope:** `{ data, error, meta }`
- **Tester:** Sayali
- **Date:** 30 Nov 2026
- **Branch:** `test/day11-api-testing`

> Fill the **Actual Result** and **Pass/Fail** columns after running the collection. Do not mark a test as Pass only because the status is 200. Validate the response body, and confirm with a follow-up GET where data is changed.

Legend: **P** = positive test, **N** = negative test.

## 1. Authentication

| ID | Type | Test case | Method / Endpoint | Input | Expected status | Expected body / validation | Actual result | Pass/Fail |
|---|---|---|---|---|---|---|---|---|
| TC-01 | P | Login with valid credentials | POST `/auth/login` | valid email + password | 200 | token present, user role correct, no password field | | |
| TC-02 | N | Login with wrong password | POST `/auth/login` | valid email, wrong password | 401 | clear error message, no token | | |
| TC-03 | N | Login with non-existent email | POST `/auth/login` | unknown email | 401 | same message as TC-02 (no user enumeration) | | |
| TC-04 | N | Login with missing password | POST `/auth/login` | email only | 400 | validation error names `password` | | |
| TC-05 | N | Login with invalid email format | POST `/auth/login` | `email: "abc"` | 400 | validation error on `email` | | |
| TC-06 | N | Login with empty body | POST `/auth/login` | `{}` | 400 | validation errors, not a 500 | | |
| TC-07 | N | Access protected route with no token | GET `/tickets` | no Authorization header | 401 | error message, no data | | |
| TC-08 | N | Access protected route with tampered/invalid token | GET `/tickets` | `Bearer abc.def.ghi` | 401 | no data leaked | | |

## 2. Users

| ID | Type | Test case | Method / Endpoint | Input | Expected status | Expected body / validation | Actual result | Pass/Fail |
|---|---|---|---|---|---|---|---|---|
| TC-09 | P | Admin lists users | GET `/users` | admin token | 200 | array in `data`, `meta.total`, no `passwordHash` | | |
| TC-10 | N | Customer tries to list all users (RBAC) | GET `/users` | customer token | 403 | forbidden message, no data | | |
| TC-11 | P | Get user by valid ID | GET `/users/:id` | valid id, admin token | 200 | fields match the seeded user | | |
| TC-12 | N | Get user by non-existent ID | GET `/users/<random uuid>` | admin token | 404 | not-found message | | |
| TC-13 | N | Register with duplicate email | POST `/auth/register` | existing email | 409 | conflict message | | |
| TC-14 | P | Update own profile name | PATCH `/users/:id` | `{ "name": "New Name" }` | 200 | name changed (verify with follow-up GET) | | |
| TC-15 | N | Customer updates another user (authorization) | PATCH `/users/:otherId` | customer token | 403 | no data changed | | |

## 3. Tickets

| ID | Type | Test case | Method / Endpoint | Input | Expected status | Expected body / validation | Actual result | Pass/Fail |
|---|---|---|---|---|---|---|---|---|
| TC-16 | P | Create ticket with valid data | POST `/tickets` | title, description, priority | 201 | `id` returned and saved to `{{ticketId}}`, default status OPEN | | |
| TC-17 | N | Create ticket with missing title | POST `/tickets` | no `title` | 400 | error names `title` | | |
| TC-18 | N | Create ticket with invalid priority | POST `/tickets` | `priority: "URGENTTT"` | 400 | enum validation error | | |
| TC-19 | N | Create ticket with very long title (boundary) | POST `/tickets` | 300+ char title | 400 | max-length validation, not a 500 | | |
| TC-20 | N | Create ticket without auth | POST `/tickets` | no token | 401 | no ticket created in DB | | |
| TC-21 | P | List tickets with pagination | GET `/tickets?page=1&limit=5` | none | 200 | `data.length <= 5`, `meta.total` present | | |
| TC-22 | P | Filter tickets by status | GET `/tickets?status=OPEN` | none | 200 | every item has `status === "OPEN"` | | |
| TC-23 | N | Get ticket with non-existent or malformed ID | GET `/tickets/abc` | none | 404 or 400 | handled error, not a 500 | | |
| TC-24 | P | Update ticket status to a valid value | PATCH `/tickets/:id` | `{ "status": "IN_PROGRESS" }` | 200 | follow-up GET shows new status | | |
| TC-25 | N | Update ticket with invalid status | PATCH `/tickets/:id` | `{ "status": "DONE123" }` | 400 | enum error, DB value unchanged | | |
| TC-26 | N | Customer views another customer's ticket (authorization) | GET `/tickets/:otherTicketId` | customer token | 403 or 404 | no ticket data leaked | | |
| TC-27 | P | Delete ticket | DELETE `/tickets/:id` | admin token | 200 or 204 | follow-up GET returns 404 | | |

## 4. Comments

| ID | Type | Test case | Method / Endpoint | Input | Expected status | Expected body / validation | Actual result | Pass/Fail |
|---|---|---|---|---|---|---|---|---|
| TC-28 | P | Add comment to ticket | POST `/tickets/:id/comments` | `{ "body": "Looking into it" }` | 201 | `commentId` saved, `authorId` matches logged-in user | | |
| TC-29 | N | Add empty comment | POST `/tickets/:id/comments` | `{ "body": "" }` | 400 | validation error | | |
| TC-30 | N | Add comment to non-existent ticket | POST `/tickets/<random uuid>/comments` | valid body | 404 | not-found message, no orphan comment in DB | | |

## Summary

| Metric | Count |
|---|---|
| Total test cases | 30 |
| Passed |10 |
| Failed | 18|
| Blocked / skipped | 2|

## Notes
- Adjust endpoint paths and status codes in this sheet if the implemented API differs. A mismatch with the expected behavior is a candidate bug, so log it in `docs/bug-report.md`.
- Tokens used: `{{adminToken}}`, `{{agentToken}}`, `{{customerToken}}`, set by the login requests in the Authentication folder.