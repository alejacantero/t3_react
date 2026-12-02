import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import { env, isProd } from './config/env.js';
import { query } from './db/pool.js';
import authRoutes from './routes/auth.js';
import panelRoutes from './routes/panels.js';
import { apiNotFound, errorHandler } from './middleware/errors.js';

const app = express();

app.set('trust proxy', 1); // Railway está detrás de un proxy (necesario para IP real y cookies seguras)

app.use(
  helmet({
    contentSecurityPolicy: {
      useDefaults: true,
      directives: {
        'script-src': ["'self'", "'unsafe-inline'"], // el index.html tiene un script inline para el tema
        'script-src-attr': ["'unsafe-inline'"],
        'style-src': ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'], // MUI inyecta estilos
        'font-src': ["'self'", 'https://fonts.gstatic.com', 'data:'],
        'img-src': ["'self'", 'data:'],
        'connect-src': ["'self'"],
        'worker-src': ["'self'"],
        'manifest-src': ["'self'"],
        'upgrade-insecure-requests': isProd ? [] : null,
      },
    },
  }),
);

// Solo hace falta si el frontend está en otro dominio
if (env.CLIENT_ORIGIN) {
  app.use(cors({ origin: env.CLIENT_ORIGIN.split(',').map((o) => o.trim()), credentials: true }));
}

app.use(compression());
app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());

/* ---------- API ---------- */
app.get('/api/health', async (req, res) => {
  await query('SELECT 1');
  res.json({ status: 'ok' });
});
app.use('/api/auth', authRoutes);
app.use('/api', panelRoutes);
app.use('/api', apiNotFound);

/* ---------- Frontend compilado (producción): Express sirve ../../frontend/dist ---------- */
const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../frontend/dist');
if (fs.existsSync(dist)) {
  app.use(
    express.static(dist, {
      index: false,
      setHeaders(res, filePath) {
        if (/[\\/]assets[\\/]/.test(filePath)) res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        else res.setHeader('Cache-Control', 'no-cache'); // index.html y sw.js siempre frescos
      },
    }),
  );
  app.use((req, res, next) => {
    if ((req.method !== 'GET' && req.method !== 'HEAD') || path.extname(req.path)) return next();
    res.setHeader('Cache-Control', 'no-cache');
    res.sendFile(path.join(dist, 'index.html'));
  });
}

app.use(errorHandler);

export { app };