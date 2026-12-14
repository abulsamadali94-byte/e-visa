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

app.disable('x-powered-by');
app.use(helmet());
app.use(express.json());

app.use('/api', rateLimit({ windowMs: 60_000, limit: 60, standardHeaders: true, legacyHeaders: false }));
app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.use('/api/visas', visasRouter);
app.use('/api', (_req, res) => res.status(404).json({ error: 'not_found' }));

// In production, serve the built React app from the same server.
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (_req, res) => res.sendFile(path.join(clientDist, 'index.html')));
}

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'server_error' });
});

app.listen(port, () => console.log(`Passline server listening on http://localhost:${port}`));
