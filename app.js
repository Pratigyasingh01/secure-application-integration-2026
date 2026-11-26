import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { createDatabase } from './db.js';
import { applicationSchema, validationErrors } from './validation.js';
import { createLogger } from './logger.js';

export function createApp({
  db = createDatabase(),
  clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  logger = createLogger()
} = {}) {
  const app = express();
  app.disable('x-powered-by');
  app.use(helmet());
  app.use(cors({ origin: clientOrigin, methods: ['GET', 'POST'], allowedHeaders: ['Content-Type'] }));
  app.use(express.json({ limit: '10kb' }));

  app.use((req, res, next) => {
    const started = Date.now();
    res.on('finish', () => logger.info('http_request', {
      method: req.method,
      path: req.path,
      statusCode: res.statusCode,
      durationMs: Date.now() - started
    }));
    next();
  });

  app.use('/api', rateLimit({
    windowMs: 15 * 60 * 1000, limit: 100, standardHeaders: 'draft-7',
    legacyHeaders: false, message: { message: 'Too many requests. Please try again later.' }
  }));

  app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

  app.get('/api/health/ready', (_req, res) => {
    try {
      db.prepare('SELECT 1 AS ready').get();
      res.json({ status: 'ready', database: 'connected' });
    } catch (error) {
      logger.error('readiness_check_failed', { errorName: error?.name || 'Error' });
      res.status(503).json({ status: 'not_ready', database: 'unavailable' });
    }
  });

  app.get('/api/applications', (req, res) => {
    const status = typeof req.query.status === 'string' ? req.query.status : '';
    const search = typeof req.query.search === 'string' ? req.query.search.trim().slice(0, 80) : '';
    const allowed = ['pending', 'review', 'accepted'];
    if (status && !allowed.includes(status)) return res.status(400).json({ message: 'Invalid status filter.' });

    // User-controlled values are bound as SQL parameters.
    let rows;
    if (status && search) {
      rows = db.prepare('SELECT id, full_name AS fullName, role, status, created_at AS createdAt FROM applications WHERE status = ? AND (full_name LIKE ? OR role LIKE ?) ORDER BY created_at DESC LIMIT 100')
        .all(status, `%${search}%`, `%${search}%`);
    } else if (status) {
      rows = db.prepare('SELECT id, full_name AS fullName, role, status, created_at AS createdAt FROM applications WHERE status = ? ORDER BY created_at DESC LIMIT 100').all(status);
    } else if (search) {
      rows = db.prepare('SELECT id, full_name AS fullName, role, status, created_at AS createdAt FROM applications WHERE full_name LIKE ? OR role LIKE ? ORDER BY created_at DESC LIMIT 100')
        .all(`%${search}%`, `%${search}%`);
    } else {
      rows = db.prepare('SELECT id, full_name AS fullName, role, status, created_at AS createdAt FROM applications ORDER BY created_at DESC LIMIT 100').all();
    }
    res.json({ items: rows });
  });

  app.post('/api/applications', (req, res) => {
    const parsed = applicationSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: 'Validation failed.', errors: validationErrors(parsed.error) });
    const { fullName, email, role, message } = parsed.data;
    const result = db.prepare('INSERT INTO applications (full_name,email,role,message,status,created_at) VALUES (?,?,?,?,?,?)')
      .run(fullName, email, role, message, 'pending', new Date().toISOString());
    const created = db.prepare('SELECT id, full_name AS fullName, role, status, created_at AS createdAt FROM applications WHERE id = ?').get(result.lastInsertRowid);
    logger.info('application_created', { applicationId: created.id });
    res.status(201).json({ item: created });
  });

  app.use((error, _req, res, _next) => {
    if (error?.type === 'entity.too.large') return res.status(413).json({ message: 'Request body is too large.' });
    if (error instanceof SyntaxError && 'body' in error) return res.status(400).json({ message: 'Invalid JSON body.' });
    logger.error('unhandled_request_error', { errorName: error?.name || 'Error' });
    res.status(500).json({ message: 'An unexpected server error occurred.' });
  });
  return app;
}
