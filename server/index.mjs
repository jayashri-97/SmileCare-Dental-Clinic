import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import {
  ADMIN_API_KEY,
  ALLOWED_ORIGINS,
  CLINIC_SERVICES,
  DIST_DIR,
  PORT,
} from './config.mjs';
import {
  countAppointments,
  createAppointment,
  deleteAppointment,
  getAppointmentByReference,
  getDb,
  listAppointments,
  updateAppointmentStatus,
} from './db.mjs';
import {
  isValidIsoDate,
  isValidReferenceCode,
  isValidStatus,
  validateAppointmentInput,
} from './validation.mjs';

const MAX_BODY_BYTES = 16 * 1024;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_BOOKINGS = 20;
const bookingRateMap = new Map();

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

function applySecurityHeaders(req, res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  const origin = req.headers.origin;
  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PATCH,DELETE,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type,X-Admin-Key');
  }
}

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    let size = 0;

    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(Object.assign(new Error('Request payload too large.'), { statusCode: 413 }));
        req.destroy();
        return;
      }
      raw += chunk.toString('utf-8');
    });

    req.on('end', () => {
      if (!raw.trim()) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(Object.assign(new Error('Invalid JSON payload.'), { statusCode: 400 }));
      }
    });

    req.on('error', () => {
      reject(Object.assign(new Error('Failed to read request body.'), { statusCode: 400 }));
    });
  });
}

function checkBookingRateLimit(req) {
  const ip = req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const entry = bookingRateMap.get(ip);

  if (!entry || now > entry.resetAt) {
    bookingRateMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (entry.count >= RATE_LIMIT_MAX_BOOKINGS) {
    return false;
  }

  entry.count += 1;
  return true;
}

function isAuthorizedAdmin(req) {
  if (!ADMIN_API_KEY) {
    // When no ADMIN_API_KEY is configured, restrict staff endpoints to loopback requests only.
    const addr = req.socket.remoteAddress || '';
    return addr === '127.0.0.1' || addr === '::1' || addr === '::ffff:127.0.0.1';
  }

  const provided = String(req.headers['x-admin-key'] || '');
  const expectedBuf = Buffer.from(ADMIN_API_KEY);
  const providedBuf = Buffer.from(provided);
  if (expectedBuf.length !== providedBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, providedBuf);
}

function serveStaticFile(reqPath, res) {
  if (!fs.existsSync(DIST_DIR)) {
    sendJson(res, 404, {
      error: 'Frontend build not found. Run "npm run build" first or use "npm run dev:full".',
    });
    return;
  }

  const safePath = path.normalize(reqPath).replace(/^(\.\.(\/|\\|$))+/, '');
  let targetFile = path.join(DIST_DIR, safePath === '/' ? 'index.html' : safePath);

  if (!targetFile.startsWith(DIST_DIR)) {
    sendJson(res, 403, { error: 'Forbidden' });
    return;
  }

  if (!fs.existsSync(targetFile) || fs.statSync(targetFile).isDirectory()) {
    // SPA fallback only for extension-less navigation routes
    if (path.extname(safePath)) {
      sendJson(res, 404, { error: 'File not found' });
      return;
    }
    targetFile = path.join(DIST_DIR, 'index.html');
  }

  const ext = path.extname(targetFile).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const cacheControl =
    ext === '.html' ? 'no-cache' : 'public, max-age=31536000, immutable';

  res.writeHead(200, {
    'Content-Type': contentType,
    'Cache-Control': cacheControl,
  });
  fs.createReadStream(targetFile).pipe(res);
}

async function handleApiRequest(req, res, url) {
  const { pathname, searchParams } = url;
  const method = req.method || 'GET';

  if (method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // Health check
  if (method === 'GET' && pathname === '/api/health') {
    sendJson(res, 200, {
      status: 'ok',
      service: 'SmileCare Dental Clinic API',
      database: 'sqlite',
      appointmentsCount: countAppointments(),
      timestamp: new Date().toISOString(),
    });
    return;
  }

  // Services catalog
  if (method === 'GET' && pathname === '/api/services') {
    sendJson(res, 200, { services: CLINIC_SERVICES });
    return;
  }

  // Create appointment
  if (method === 'POST' && pathname === '/api/appointments') {
    if (!checkBookingRateLimit(req)) {
      sendJson(res, 429, {
        error: 'Too many appointment requests. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = await readJsonBody(req);
    const validation = validateAppointmentInput(body);
    if (!validation.ok) {
      sendJson(res, 400, {
        error: 'Please correct the highlighted fields.',
        errors: validation.errors,
      });
      return;
    }

    const appointment = createAppointment(validation.data);
    sendJson(res, 201, {
      message: 'Appointment request saved successfully.',
      appointment,
    });
    return;
  }

  // List appointments (admin / local loopback)
  if (method === 'GET' && pathname === '/api/appointments') {
    if (!isAuthorizedAdmin(req)) {
      sendJson(res, 401, { error: 'Unauthorized. Provide a valid X-Admin-Key header.' });
      return;
    }

    const statusFilter = searchParams.get('status') || undefined;
    const dateFilter = searchParams.get('date') || undefined;

    if (statusFilter && !isValidStatus(statusFilter)) {
      sendJson(res, 400, { error: 'Invalid status filter.' });
      return;
    }
    if (dateFilter && !isValidIsoDate(dateFilter)) {
      sendJson(res, 400, { error: 'Invalid date filter (expected YYYY-MM-DD).' });
      return;
    }

    const appointments = listAppointments({ status: statusFilter, date: dateFilter });
    sendJson(res, 200, { count: appointments.length, appointments });
    return;
  }

  // Public booking status lookup by reference code
  const refMatch = pathname.match(/^\/api\/appointments\/([A-Za-z0-9-]+)$/);
  if (method === 'GET' && refMatch) {
    const code = refMatch[1];
    if (!isValidReferenceCode(code)) {
      sendJson(res, 400, {
        error: 'Invalid booking reference format. Example: SC-2026-AB12C.',
      });
      return;
    }

    const appointment = getAppointmentByReference(code);
    if (!appointment) {
      sendJson(res, 404, {
        error: 'No appointment found with that reference code.',
      });
      return;
    }

    sendJson(res, 200, { appointment });
    return;
  }

  // Update appointment status (admin / local loopback)
  const statusMatch = pathname.match(/^\/api\/appointments\/(\d+)\/status$/);
  if (method === 'PATCH' && statusMatch) {
    if (!isAuthorizedAdmin(req)) {
      sendJson(res, 401, { error: 'Unauthorized. Provide a valid X-Admin-Key header.' });
      return;
    }

    const id = Number(statusMatch[1]);
    const body = await readJsonBody(req);
    if (!isValidStatus(body?.status)) {
      sendJson(res, 400, {
        error: 'Status must be one of: pending, confirmed, completed, cancelled.',
      });
      return;
    }

    const updated = updateAppointmentStatus(id, body.status);
    if (!updated) {
      sendJson(res, 404, { error: 'Appointment not found.' });
      return;
    }

    sendJson(res, 200, { message: 'Appointment status updated.', appointment: updated });
    return;
  }

  // Delete appointment (admin / local loopback)
  const deleteMatch = pathname.match(/^\/api\/appointments\/(\d+)$/);
  if (method === 'DELETE' && deleteMatch) {
    if (!isAuthorizedAdmin(req)) {
      sendJson(res, 401, { error: 'Unauthorized. Provide a valid X-Admin-Key header.' });
      return;
    }

    const id = Number(deleteMatch[1]);
    const deleted = deleteAppointment(id);
    if (!deleted) {
      sendJson(res, 404, { error: 'Appointment not found.' });
      return;
    }

    sendJson(res, 200, { message: 'Appointment deleted.', id });
    return;
  }

  sendJson(res, 404, { error: 'API endpoint not found.' });
}

// Initialize SQLite database on boot
getDb();

const server = http.createServer(async (req, res) => {
  applySecurityHeaders(req, res);

  try {
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    if (url.pathname.startsWith('/api/')) {
      await handleApiRequest(req, res, url);
      return;
    }

    serveStaticFile(url.pathname, res);
  } catch (err) {
    const statusCode = err?.statusCode || 500;
    const message =
      statusCode >= 500 ? 'An unexpected server error occurred.' : err.message;
    if (statusCode >= 500) {
      console.error('[SmileCare API Error]', err);
    }
    sendJson(res, statusCode, { error: message });
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`SmileCare Dental Clinic server listening on http://127.0.0.1:${PORT}`);
  if (!ADMIN_API_KEY) {
    console.log('Admin API key not set — staff endpoints allow localhost requests only.');
  }
});

function shutdown() {
  server.close(() => {
    process.exit(0);
  });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
