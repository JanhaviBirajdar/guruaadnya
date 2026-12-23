import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { isMongoReady } from './config/db.js';
import trustRoutes from './routes/trustRoutes.js';
import storiesRoutes from './routes/storiesRoutes.js';
import submissionsRoutes from './routes/submissionsRoutes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function resolveCorsOrigin() {
  const raw = process.env.CLIENT_ORIGIN?.trim();
  if (!raw) return true;
  const origins = raw
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
  return origins.length === 1 ? origins[0] : origins;
}

export function createApp() {
  const app = express();

  app.use(helmet({ contentSecurityPolicy: false }));
  app.use(
    cors({
      origin: resolveCorsOrigin(),
    })
  );
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'Guru Aadnya Charitable Trust API',
      database: isMongoReady() ? 'mongodb' : 'fallback-store',
    });
  });

  app.use('/api/trust', trustRoutes);
  app.use('/api/stories', storiesRoutes);
  app.use('/api', submissionsRoutes);

  // Serve built React application directly only outside Vercel serverless (Vercel CDN handles static files)
  if (!process.env.VERCEL) {
    const clientDist = path.resolve(__dirname, '../../client/dist');
    if (fs.existsSync(clientDist)) {
      app.use(express.static(clientDist));
      app.get('*', (req, res, next) => {
        if (req.path.startsWith('/api')) return next();
        return res.sendFile(path.join(clientDist, 'index.html'));
      });
    }
  }

  app.use((err, _req, res, _next) => {
    console.error('[api] Error:', err);
    res.status(500).json({ error: 'An internal server error occurred.' });
  });

  return app;
}
