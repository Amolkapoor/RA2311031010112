# Campus Notifications Microservice

A full-stack application providing a Priority Inbox for campus notifications. Implements Stages 1 & 2.

## Project Structure

```
├── logging-middleware/          # Shared logging utility
├── notification_app_be/         # Backend (Node.js + Express)
├── notification_app_fe/         # Static frontend (Stage 1)
├── notification_app_fe_react/   # React/Next.js frontend (Stage 2)
├── notification_system_design.md # Design documentation
├── .gitignore                   # Git ignore rules
└── README.md                    # This file
```

## Quick Start

### Backend (Stage 1 & 2 API Server)

```bash
cd notification_app_be
npm install
npm start
```

Runs on **http://localhost:4000**

**API Documentation:** See [notification_system_design.md](notification_system_design.md)

### Frontend - Stage 2 (React/Next.js)

```bash
cd notification_app_fe_react
npm install
npm run dev
```

Runs on **http://localhost:3000**

## Key Features

### Stage 1: Priority Inbox API
- GET `/api/notifications` with query parameters: `limit`, `page`, `notification_type`
- Priority scoring: Placement > Result > Event, weighted by recency
- Access code authentication: `QkbpxH`
- Centralized logging middleware

### Stage 2: React Frontend
- Responsive UI with Material UI styling
- Display all notifications with pagination
- Filter by notification type (Placement, Result, Event)
- Real-time updates from backend API
- Robust error handling
- Mobile & desktop views

## Requirements
- Node.js 16+
- npm or yarn
- Backend and frontend run on separate ports (4000 & 3000)

## Documentation
- [Design Document](notification_system_design.md) — Architecture and API specs
- [Backend README](notification_app_be/README.md) — Backend setup
- [Frontend README](notification_app_fe_react/README.md) — Frontend setup
