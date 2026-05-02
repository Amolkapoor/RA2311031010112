# Campus Notifications Microservice (scaffold)

This repository contains a small demo of a Campus Notifications Priority Inbox.

Structure
- `logging-middleware/` — centralized logger to be used by all application code.
- `notification_app_be/` — Node.js backend (Express).
- `notification_app_fe/` — simple static frontend.
- `notification_system_design.md` — design explanation and algorithm.

Run backend:

```powershell
cd notification_app_be
npm install
npm start
```

Open browser to `http://localhost:4000/` to use the frontend.
