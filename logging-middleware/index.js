const fs = require('fs');
const path = require('path');

const logsDir = path.join(__dirname, '..', 'logs');
if (!fs.existsSync(logsDir)) fs.mkdirSync(logsDir, { recursive: true });
const logFile = path.join(logsDir, 'app.log');

function writeLog(level, msg, meta) {
  const entry = { ts: new Date().toISOString(), level, msg, meta };
  try {
    fs.appendFileSync(logFile, JSON.stringify(entry) + '\n');
  } catch (err) {
    // avoid console usage; swallow errors silently so logger never throws
  }
}

const logger = {
  info: (msg, meta) => writeLog('info', msg, meta || {}),
  warn: (msg, meta) => writeLog('warn', msg, meta || {}),
  error: (msg, meta) => writeLog('error', msg, meta || {}),
};

function loggerMiddleware(req, res, next) {
  const start = Date.now();
  logger.info('req.start', { method: req.method, url: req.originalUrl });
  res.on('finish', () => {
    const duration = Date.now() - start;
    logger.info('req.finish', { method: req.method, url: req.originalUrl, status: res.statusCode, duration });
  });
  next();
}

module.exports = { loggerMiddleware, logger };
