# Campus Notifications Frontend (Stage 2)

A responsive React/Next.js application built with Material UI that displays campus notifications with filtering and pagination.

## Features
- Display all notifications with pagination
- Filter by notification type (Placement, Result, Event)
- Responsive design (desktop & mobile)
- Real-time priority scoring based on notification type and recency
- Error handling and loading states
- Uses Material UI for styling

## Installation & Run

```bash
cd notification_app_fe_react
npm install
npm run dev
```

The app will run on **http://localhost:3000**

## Requirements
- Node.js 16+
- Backend running on http://localhost:4000
- Access code: `QkbpxH`

## Pages
- **All Notifications** — Display all notifications with pagination
- **Placement Filter** — Show only Placement-type notifications
- **Result Filter** — Show only Result-type notifications  
- **Event Filter** — Show only Event-type notifications

## API Integration
- Proxies requests to backend API running on port 4000
- Sends `x-access-code` header for authentication
- Supports pagination via `limit` and `page` query parameters
- Supports filtering via `notification_type` query parameter
