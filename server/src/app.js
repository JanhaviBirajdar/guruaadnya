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

export function createApp() {
  const app = express();

  app.use(helmet({ contentSecurityPolicy: false }));
  app.use(
    cors({
      origin: process.env.CLIENT_ORIGIN || true,
    })
  );
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'Guru Aadnya Charitable Trust API',
      database: isMongoReady() ? 'mongodb' : 'local-fallback',
    });
  });

  app.use('/api/trust', trustRoutes);
  app.use('/api/stories', storiesRoutes);
  app.use('/api', submissionsRoutes);

  // Serve built React application in production when client/dist exists
  const clientDist = path.resolve(__dirname, '../../client/dist');
  if (fs.existsSync(clientDist)) {
    app.use(express.static(clientDist));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api')) return next();
      return res.sendFile(path.join(clientDist, 'index.html'));
    });
  }

  app.use((err, _req, res, _next) => {
    console.error('[api] Error:', err);
    res.status(500).json({ error: 'An internal server error occurred.' });
  });

  return app;
}
