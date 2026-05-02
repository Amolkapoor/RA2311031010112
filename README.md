# Campus Notifications

A simple notification system for campus updates. Shows Placement, Result, and Event notifications sorted by priority and date.

## Running It

### Backend

```bash
cd notification_app_be
npm install
npm start
```

Runs on http://localhost:4000

### Frontend

```bash
cd notification_app_fe_react
npm install
npm run dev
```

Runs on http://localhost:3000

## What It Does

- Shows all notifications in a list with tabs for filtering
- Sorts by type (Placement > Result > Event) and newest first
- Search to find specific notifications
- Pagination to browse through notifications
- Material UI for styling
- All requests need access code: `QkbpxH`

## Setup

Need Node.js 16+. Run both servers (backend on 4000, frontend on 3000). See individual READMEs for more details.
