import 'dotenv/config';

import express, { type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';
import { dirname, extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = dirname(fileURLToPath(import.meta.url));
const applicationEmail =
  process.env.APPLICATION_EMAIL?.trim() || 'tavernon3ct@gmail.com';
const maxAttachmentBytes = 8 * 1024 * 1024;
const maxApplicationTextLength = 100_000;
const allowedResumeExtensions = new Set(['.pdf', '.doc', '.docx', '.txt']);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ApplicationType = 'job' | 'entertainment';
type ApplicationFields = Record<string, string | string[]>;
type ApplicationRequest = {
  type?: unknown;
  fields?: unknown;
  attachment?: unknown;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseFields(value: unknown): ApplicationFields | null {
  if (
    !isRecord(value) ||
    Object.keys(value).length === 0 ||
    Object.keys(value).length > 30
  ) {
    return null;
  }

  const fields: ApplicationFields = {};
  let totalLength = 0;
  for (const [label, rawValue] of Object.entries(value)) {
    if (!label.trim() || label.length > 80) return null;
    if (typeof rawValue === 'string') {
      if (rawValue.length > maxApplicationTextLength) return null;
      fields[label] = rawValue;
      totalLength += rawValue.length;
    } else if (
      Array.isArray(rawValue) &&
      rawValue.length <= 20 &&
      rawValue.every((item) => typeof item === 'string' && item.length <= 200)
    ) {
      fields[label] = rawValue as string[];
      totalLength += rawValue.reduce((sum, item) => sum + item.length, 0);
    } else {
      return null;
    }
    if (totalLength > maxApplicationTextLength) return null;
  }

  return fields;
}

function getField(fields: ApplicationFields, label: string): string {
  const value = fields[label];
  return Array.isArray(value) ? value.join(', ') : value?.trim() ?? '';
}

function validAttachment(
  value: unknown
): { filename: string; content: string } | null | false {
  if (value === undefined || value === null) return null;
  if (!isRecord(value)) return false;

  const { filename, content } = value;
  if (typeof filename !== 'string' || typeof content !== 'string') return false;
  const safeFilename = filename
    .split(/[\\/]/)
    .pop()
    ?.replace(/[^a-zA-Z0-9._-]/g, '_');
  if (
    !safeFilename ||
    !allowedResumeExtensions.has(extname(safeFilename).toLowerCase()) ||
    content.length === 0 ||
    !/^[A-Za-z0-9+/]*={0,2}$/.test(content) ||
    Buffer.byteLength(content, 'base64') > maxAttachmentBytes
  ) {
    return false;
  }

  return { filename: safeFilename, content };
}

function isValidApplication(
  type: unknown,
  fields: ApplicationFields
): type is ApplicationType {
  if (type !== 'job' && type !== 'entertainment') return false;
  const requiredLabels =
    type === 'job'
      ? ['Name', 'Email', 'Phone', 'Position(s)', 'Available Start Date']
      : ['Contact Name', 'Email', 'Phone', 'Type of Entertainment', 'Genre'];
  return (
    requiredLabels.every((label) => getField(fields, label).length > 0) &&
    emailPattern.test(getField(fields, 'Email'))
  );
}

function createSubject(type: ApplicationType, fields: ApplicationFields): string {
  const name =
    getField(fields, type === 'job' ? 'Name' : 'Group / Individual Name') ||
    getField(fields, 'Contact Name');
  const detail = getField(
    fields,
    type === 'job' ? 'Position(s)' : 'Type of Entertainment'
  );
  return `${type === 'job' ? 'Job application' : 'Entertainment inquiry'} - ${detail} (${name})`
    .replace(/[\r\n]/g, ' ')
    .slice(0, 200);
}

async function submitApplication(req: Request, res: Response): Promise<void> {
  const { type: rawType, fields: rawFields, attachment: rawAttachment } =
    req.body as ApplicationRequest;
  const fields = parseFields(rawFields);
  if (!fields || !isValidApplication(rawType, fields)) {
    res
      .status(400)
      .json({ error: 'Please check the application details and try again.' });
    return;
  }

  const attachment = validAttachment(rawAttachment);
  if (attachment === false || (attachment && rawType !== 'job')) {
    res
      .status(400)
      .json({ error: 'The resume attachment is invalid or too large.' });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.RESEND_FROM_EMAIL?.trim();
  if (!apiKey || !from || /[\r\n]/.test(from) || !emailPattern.test(applicationEmail)) {
    console.error('Application email is not configured.');
    res.status(503).json({
      error: 'Application email is temporarily unavailable. Please contact the restaurant directly.',
    });
    return;
  }

  const text = Object.entries(fields)
    .map(
      ([label, value]) =>
        `${label}: ${Array.isArray(value) ? value.join(', ') : value}`
    )
    .join('\n\n');
  const email: Record<string, unknown> = {
    from,
    to: [applicationEmail],
    reply_to: getField(fields, 'Email'),
    subject: createSubject(rawType, fields),
    text,
  };
  if (attachment) {
    email.attachments = [
      { filename: attachment.filename, content: attachment.content },
    ];
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(email),
    });
    if (!response.ok) {
      console.error(`Application email provider returned ${response.status}.`);
      res.status(502).json({
        error: 'We could not send your application right now. Please try again or contact the restaurant directly.',
      });
      return;
    }
    res.status(202).json({ message: 'Application sent successfully.' });
  } catch (error) {
    console.error('Application email delivery failed.', error);
    res.status(502).json({
      error: 'We could not send your application right now. Please try again or contact the restaurant directly.',
    });
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '12mb' }));
  app.post('/api/applications', (req, res) => {
    void submitApplication(req, res);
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
