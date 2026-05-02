const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const { loggerMiddleware, logger } = require(path.join(__dirname, '..', 'logging-middleware'));

const ACCESS_CODE = process.env.ACCESS_CODE || 'QkbpxH';

function requireAccessCode(req, res, next) {
  const code = req.headers['x-access-code'] || req.query.access_code;
  if (code !== ACCESS_CODE) {
    logger.warn('auth.failure', { path: req.originalUrl, ip: req.ip });
    return res.status(401).json({ error: 'unauthorized' });
  }
  next();
}

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(loggerMiddleware);

// Serve frontend static files
app.use('/', express.static(path.join(__dirname, '..', 'notification_app_fe')));

// Protect API endpoints with pre-shared access code
app.use('/api', requireAccessCode);

// In-memory sample notifications with Stage 1 API format
let notifications = [
  { ID: 'd146095a-0d86-4a34-9e69-3900a14576bc', Type: 'Result', Message: 'mid-sem', Timestamp: '2026-04-22 17:51:30' },
  { ID: 'b283218f-ea5a-4b7c-93a9-1f2f240d64b0', Type: 'Placement', Message: 'CSX Corporation hiring', Timestamp: '2026-04-22 17:51:18' },
  { ID: '81589ada-0ad3-4f77-9554-f52fb558e09d', Type: 'Event', Message: 'farewell', Timestamp: '2026-04-22 17:51:06' },
  { ID: '0005513a-142b-4bbc-8678-eefec65e1ede', Type: 'Result', Message: 'mid-sem', Timestamp: '2026-04-22 17:50:54' },
  { ID: 'ea836726-c25e-4f21-a72f-544a6af8a37f', Type: 'Result', Message: 'project-review', Timestamp: '2026-04-22 17:50:42' },
  { ID: '003cb427-8fc6-47f7-bb00-be228f6b0d2c', Type: 'Result', Message: 'external', Timestamp: '2026-04-22 17:50:30' },
  { ID: '1cfce5ee-ad37-4894-8946-d707627176a5', Type: 'Event', Message: 'tech-fest', Timestamp: '2026-04-22 17:50:06' },
  { ID: 'cf2885a6-45ac-4ba0-b548-6e9e9d4c52c8', Type: 'Result', Message: 'project-review', Timestamp: '2026-04-22 17:49:54' },
  { ID: '8a7412bd-6065-4d09-8501-a37f11cc848b', Type: 'Placement', Message: 'Advanced Micro Devices Inc. hiring', Timestamp: '2026-04-22 17:49:42' }
];

function typePriority(type) {
  switch ((type || '').toLowerCase()) {
    case 'placement': return 3;
    case 'result': return 2;
    case 'event': return 1;
    default: return 1;
  }
}

function parseTimestamp(ts) {
  const d = new Date(ts);
  return isNaN(d.getTime()) ? new Date() : d;
}

function recencyScore(timestamp) {
  const ageMs = Date.now() - parseTimestamp(timestamp).getTime();
  const days = ageMs / (1000 * 60 * 60 * 24);
  return Math.max(0, 1 - days / 30);
}

function priorityScore(n) {
  return typePriority(n.Type) * (recencyScore(n.Timestamp) + 0.1);
}

// Returns notifications with query parameters: limit, page, notification_type
app.get('/api/notifications', (req, res) => {
  const limit = parseInt(req.query.limit || '10', 10);
  const page = parseInt(req.query.page || '0', 10);
  const notificationType = req.query.notification_type;
  
  let filtered = notifications.slice();
  
  if (notificationType) {
    filtered = filtered.filter(n => n.Type.toLowerCase() === notificationType.toLowerCase());
  }
  
  filtered.sort((a, b) => priorityScore(b) - priorityScore(a));
  
  const start = page * limit;
  const end = start + limit;
  const paginated = filtered.slice(start, end);
  
  logger.info('fetch.notifications', { limit, page, type: notificationType, returned: paginated.length });
  res.json({ 
    notifications: paginated,
    total: filtered.length,
    page,
    limit
  });
});


// Endpoint to receive logs from frontend clients
app.post('/api/logs', (req, res) => {
  const payload = req.body || {};
  logger.info('client.log', payload);
  res.json({ ok: true });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  logger.info('server.start', { port: PORT });
});
