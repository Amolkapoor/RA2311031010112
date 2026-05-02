# Campus Notifications — System Design

Overview
- A lightweight microservice that surfaces a Priority Inbox of the top `n` unread notifications.
- Backend: Node.js + Express. Frontend: minimal static client.
- Centralized logging via `logging-middleware` that writes structured JSON lines to `logs/app.log`.

Priority Algorithm
- Score = weight * typePriority * (recencyScore + 0.1)
  - `weight` — numeric importance (0-10).
  - `typePriority` — placement:3, result:2, event:1.
  - `recencyScore` — newest notifications score closer to 1; decays over 30 days.
- Sort unread notifications by Score descending and return top `n`.

APIs
- `GET /api/notifications?top=n` — returns `{ topN, allUnread }`.
- `POST /api/notifications/mark-read` — body `{ id }` marks as read.
- `POST /api/logs` — client log ingestion; forwarded to `logger`.

Logging
- All server-side logs are handled exclusively by the `logging-middleware` module.
- Frontend sends user-interaction logs to `/api/logs` which the backend records via the same logger.
- Logs are JSON lines written to `logs/app.log` for later ingestion/analysis.

Notes & Next Steps
- Persist notifications in a DB for production (Postgres / MongoDB).
- Add authentication/authorization layer if needed (skipped per test instructions).
- Add pagination, filters, and user preferences for `top` default.
