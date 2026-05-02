# Campus Notifications Microservice — System Design

## Stage 1

### Overview
A lightweight microservice that provides a Priority Inbox API returning notifications sorted by priority (Placement > Result > Event) and recency.

**Backend:** Node.js + Express  
**Logging:** Centralized `logging-middleware` that writes JSON lines to `logs/app.log`  
**Access:** Pre-shared access code (no registration/login required)

### Priority Algorithm
```
score = typePriority(Type) × (recencyScore(Timestamp) + 0.1)

Where:
- typePriority: Placement=3, Result=2, Event=1
- recencyScore: 1 (newest) → 0 (30+ days old)
```

### API: GET `/api/notifications`

**Query Parameters:**
- `limit` (int, default=10) — number of notifications per page
- `page` (int, default=0) — page number (0-indexed)
- `notification_type` (string, optional) — filter by "Placement", "Result", or "Event"

**Response (200 OK):**
```json
{
  "notifications": [
    {
      "ID": "uuid-string",
      "Type": "Placement|Result|Event",
      "Message": "notification text",
      "Timestamp": "YYYY-MM-DD HH:MM:SS"
    }
  ],
  "total": 9,
  "page": 0,
  "limit": 10
}
```

**Constraints:**
- API is protected; requires `x-access-code` header with access code `QkbpxH`

### Logging
- All server-side activities logged via `logging-middleware`.
- Logs written as JSON lines to `logs/app.log`.
- Frontend can send interaction logs to `POST /api/logs`.

---

## Stage 2

### Overview
A responsive **React/Next.js** frontend that displays:
- All notifications (with pagination)
- Priority Inbox (top-N notifications)
- Filtering by notification type
- Responsive UI (desktop & mobile)

**Frontend URL:** http://localhost:3000  
**Styling:** Material UI (REQUIRED)

### Features
1. **All Notifications Page** — Display all notifications with pagination
2. **Priority Inbox** — Display top-N notifications sorted by priority
3. **Filters** — Filter by Type (Event, Result, Placement) on separate pages
4. **Responsive Design** — Works on desktop and mobile
5. **Error Handling** — Graceful error messages for network failures
6. **Logging** — Uses logging middleware; client interactions logged to backend

### Deliverables
- React/Next.js application in `notification_app_fe_react/` subdirectory
- Must run on `http://localhost:3000`
- Screenshots of working application (desktop & mobile)
- Video recording showing all functionality
- High code quality, robust error handling

