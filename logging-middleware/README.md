Logging Middleware
==================

Small Node.js logging middleware used across the project.

Exports:
- `loggerMiddleware(req,res,next)` — Express middleware that logs incoming requests and responses.
- `logger` — programmatic logger with `.info()`, `.warn()`, `.error()` that write to `logs/app.log`.

Guidelines:
- Do not use `console.log` in application code; use `logger` instead.
- Frontend can send logs to the backend `/api/logs` endpoint which delegates to `logger`.
