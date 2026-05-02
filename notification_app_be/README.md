# Notification App (Backend)

Run the backend (Node.js + Express) which serves APIs and accepts frontend logs.

Install and start:

```powershell
cd notification_app_be
npm install
npm start
```

API highlights:
- `GET /api/notifications?top=n` — Returns top `n` unread notifications using priority scoring.
- `POST /api/notifications/mark-read` — Body `{ id }` to mark notification read.
- `POST /api/logs` — Accepts client logs (forwarded to the logging middleware).

All request/response logging goes through the `logging-middleware` in the project root.

Security note: This demo uses a simple pre-shared access code to protect API endpoints as required.
- Access code (default): `QkbpxH`
- The backend reads `ACCESS_CODE` from environment or falls back to the default.
- Frontend includes this code in the `x-access-code` request header for API calls.
