export interface ApplicationEmailEnvironment {
  APPLICATION_EMAIL?: string;
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
}

type ApplicationType = 'job' | 'entertainment';
type ApplicationFields = Record<string, string | string[]>;
type ApplicationRequest = {
  type?: unknown;
  fields?: unknown;
  attachment?: unknown;
};

const defaultApplicationEmail = 'tavernon3ct@gmail.com';
const maxAttachmentBytes = 8 * 1024 * 1024;
const maxApplicationTextLength = 100_000;
const allowedResumeExtensions = new Set(['.pdf', '.doc', '.docx', '.txt']);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function jsonResponse(status: number, body: Record<string, string>): Response {
  return Response.json(body, { status });
}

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

function parseAttachment(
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
  const extension = safeFilename?.match(/\.[^.]+$/)?.[0].toLowerCase();
  const padding = content.endsWith('==') ? 2 : content.endsWith('=') ? 1 : 0;
  const decodedSize = Math.floor((content.length * 3) / 4) - padding;

  if (
    !safeFilename ||
    !extension ||
    !allowedResumeExtensions.has(extension) ||
    content.length === 0 ||
    content.length % 4 !== 0 ||
    !/^[A-Za-z0-9+/]*={0,2}$/.test(content) ||
    decodedSize > maxAttachmentBytes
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

export async function handleApplicationRequest(
  request: Request,
  env: ApplicationEmailEnvironment
): Promise<Response> {
  let body: ApplicationRequest;
  try {
    body = (await request.json()) as ApplicationRequest;
  } catch {
    return jsonResponse(400, {
      error: 'Please check the application details and try again.',
    });
  }

  const fields = parseFields(body.fields);
  if (!fields || !isValidApplication(body.type, fields)) {
    return jsonResponse(400, {
      error: 'Please check the application details and try again.',
    });
  }

  const attachment = parseAttachment(body.attachment);
  if (attachment === false || (attachment && body.type !== 'job')) {
    return jsonResponse(400, {
      error: 'The resume attachment is invalid or too large.',
    });
  }

  const applicationEmail =
    env.APPLICATION_EMAIL?.trim() || defaultApplicationEmail;
  const apiKey = env.RESEND_API_KEY?.trim();
  const from = env.RESEND_FROM_EMAIL?.trim();
  if (
    !apiKey ||
    !from ||
    /[\r\n]/.test(from) ||
    !emailPattern.test(applicationEmail)
  ) {
    console.error('Application email is not configured.');
    return jsonResponse(503, {
      error:
        'Application email is temporarily unavailable. Please contact the restaurant directly.',
    });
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
    subject: createSubject(body.type, fields),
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
      return jsonResponse(502, {
        error:
          'We could not send your application right now. Please try again or contact the restaurant directly.',
      });
    }
    return jsonResponse(202, { message: 'Application sent successfully.' });
  } catch (error) {
    console.error('Application email delivery failed.', error);
    return jsonResponse(502, {
      error:
        'We could not send your application right now. Please try again or contact the restaurant directly.',
    });
  }
}
