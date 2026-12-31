import 'dotenv/config';

import express, { type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  handleApplicationRequest,
  type ApplicationEmailEnvironment,
} from './application-email';
import {
  handleReservationRequest,
  type ReservationEmailEnvironment,
} from './reservation-email';

const rootDir = dirname(fileURLToPath(import.meta.url));
async function submitApplication(req: Request, res: Response): Promise<void> {
  const request = new globalThis.Request('http://localhost/api/applications', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req.body),
  });
  const response = await handleApplicationRequest(
    request,
    process.env as ApplicationEmailEnvironment
  );
  res
    .status(response.status)
    .type('application/json')
    .send(await response.text());
}

async function submitReservation(req: Request, res: Response): Promise<void> {
  const request = new globalThis.Request('http://localhost/api/reservations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req.body),
  });
  const response = await handleReservationRequest(
    request,
    process.env as ReservationEmailEnvironment
  );
  res
    .status(response.status)
    .type('application/json')
    .send(await response.text());
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '12mb' }));
  app.post('/api/applications', (req, res, next) => {
    void submitApplication(req, res).catch(next);
  });
  app.post('/api/reservations', (req, res, next) => {
    void submitReservation(req, res).catch(next);
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = resolve(rootDir, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => res.sendFile(resolve(distDir, 'index.html')));
  } else {
    const vite = await createViteServer({
      configFile: resolve(rootDir, 'vite.config.ts'),
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Tavern on 3 server listening on port ${port}.`);
  });
}

void startServer();
