# Backend

Express server that serves notifications and handles logging.

## Start

```bash
npm install
npm start
```

Server runs on port 4000.

## API

- `GET /api/notifications?limit=10&page=0` — Get notifications
- `GET /api/notifications?notification_type=Placement` — Filter by type
- `POST /api/logs` — Send logs from frontend

All requests need the `x-access-code: QkbpxH` header.

## How It Works

Notifications get scored by type (Placement=3, Result=2, Event=1) and how recent they are. Newer notifications score higher. Everything is logged to `logs/app.log`.
