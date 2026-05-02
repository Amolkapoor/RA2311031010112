# Logging

Simple logging for the app. Writes everything to `logs/app.log` as JSON lines.

Use `logger.info()`, `logger.warn()`, `logger.error()` in code.

The middleware automatically logs all requests and responses with timing.

No console.log - use the logger instead.
