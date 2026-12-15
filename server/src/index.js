import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import visasRouter from './routes/visas.js';

const app = express();
const port = Number(process.env.PORT) || 4000;
const here = path.dirname(fileURLToPath(import.meta.url));
const clientDist = path.resolve(here, '../../client/dist');

app.set('trust proxy', 1);
app.disable('x-powered-by');
app.use(
  helmet({
    contentSecurityPolicy: {
      useDefaults: true,
      directives: {
        "script-src": ["'self'", "'unsafe-inline'"],
        "script-src-attr": ["'none'"],
        "style-src": ["'self'", "https:", "'unsafe-inline'"],
        // Local/LAN demo runs over plain HTTP (e.g. http://192.168.x.x:4000).
        // upgrade-insecure-requests would break loading assets on phones.
        "upgrade-insecure-requests": null,
      },
    },
  })
);
app.use(express.json());

// Optional: make only specific host(s) public.
// Example: PUBLIC_HOSTS=docs.example.com,my-app.onrender.com
// If unset, all hosts are allowed (useful for local/dev).
const publicHosts = (process.env.PUBLIC_HOSTS || '')
  .split(',')
  .map((s) => s.trim().toLowerCase())
  .filter(Boolean);
if (publicHosts.length) {
  app.use((req, res, next) => {
    const host = String(req.hostname || '').toLowerCase();
    if (publicHosts.includes(host)) return next();
    // Keep health checks reachable for platform monitoring.
    if (req.path === '/api/health') return next();
    res.status(404).type('text/plain; charset=utf-8').send('Not found');
  });
}

app.use('/api', rateLimit({ windowMs: 60_000, limit: 60, standardHeaders: true, legacyHeaders: false }));
app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.use('/api/visas', visasRouter);
app.use('/api', (_req, res) => res.status(404).json({ error: 'not_found' }));

// In production, serve the built React app from the same server.
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist, {
    setHeaders(res, filePath) {
      // Avoid stale HTML on phones after rebuilds (hashed assets can still be cached).
      if (filePath.endsWith('.html')) res.setHeader('Cache-Control', 'no-store');
    },
  }));
  app.get('*', (req, res) => {
    // Don't return HTML for missing files (e.g. stale hashed assets on a cached page).
    if (path.extname(req.path)) return res.status(404).type('text').send('Not found');
    res.setHeader('Cache-Control', 'no-store');
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'server_error' });
});

app.listen(port, () => console.log(`Passline server listening on http://localhost:${port}`));
