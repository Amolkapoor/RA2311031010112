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

// In-memory sample notifications
let notifications = [
  { id: '1', title: 'Campus Placement Drive - Company A', type: 'placement', weight: 9, read: false, createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1).toISOString() },
  { id: '2', title: 'Cultural Fest this weekend', type: 'event', weight: 3, read: false, createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString() },
  { id: '3', title: 'Results released for Semester 1', type: 'result', weight: 8, read: false, createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString() },
  { id: '4', title: 'Resume workshop', type: 'event', weight: 4, read: true, createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString() },
  { id: '5', title: 'Company B Hiring Round', type: 'placement', weight: 7, read: false, createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString() }
];

function typePriority(type) {
  switch ((type || '').toLowerCase()) {
    case 'placement': return 3;
    case 'result': return 2;
    case 'event': return 1;
    default: return 1;
  }
}

function recencyScore(createdAt) {
  const ageMs = Date.now() - new Date(createdAt).getTime();
  const days = ageMs / (1000 * 60 * 60 * 24);
  return Math.max(0, 1 - days / 30); // 1 for newest, decays over 30 days
}

function priorityScore(n) {
  return (n.weight || 0) * typePriority(n.type) * (recencyScore(n.createdAt) + 0.1);
}

// Returns top N unread notifications (Priority Inbox)
app.get('/api/notifications', (req, res) => {
  const top = parseInt(req.query.top || '10', 10);
  const unread = notifications.filter(n => !n.read);
  const prioritized = unread.slice().sort((a, b) => priorityScore(b) - priorityScore(a));
  const topN = prioritized.slice(0, top);
  logger.info('fetch.priority', { top: top, returned: topN.length });
  res.json({ topN, allUnread: unread.length });
});

app.get('/api/notifications/all', (req, res) => {
  res.json({ notifications });
});

app.post('/api/notifications/mark-read', (req, res) => {
  const { id } = req.body || {};
  const found = notifications.find(n => n.id === id);
  if (!found) {
    logger.warn('mark-read.missing', { id });
    return res.status(404).json({ error: 'not found' });
  }
  found.read = true;
  logger.info('mark-read', { id });
  res.json({ ok: true, id });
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
