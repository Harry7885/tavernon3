import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import { handleReservationRequest } from './reservation-email';

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
});

function createRequest(overrides: Record<string, unknown> = {}): Request {
  return new Request('https://tavernon3.com/api/reservations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Casey Guest',
      email: 'casey@example.com',
      phone: '860-555-0100',
      date: '2027-01-10',
      time: '6:30 PM',
      partySize: '2',
      note: 'Window booth',
      ...overrides,
    }),
  });
}

const environment = {
  APPLICATION_EMAIL: 'reservations@tavernon3.com',
  RESEND_API_KEY: 'test-api-key',
  RESEND_FROM_EMAIL: 'Tavern on 3 <application@tavernon3.com>',
};

test('emails the restaurant and guest for a valid reservation request', async () => {
  const sentEmails: Record<string, unknown>[] = [];
  globalThis.fetch = async (_input, init) => {
    sentEmails.push(JSON.parse(String(init?.body)) as Record<string, unknown>);
    return new Response(null, { status: 200 });
  };

  const response = await handleReservationRequest(
    createRequest(),
    environment
  );

  assert.equal(response.status, 202);
  assert.equal(sentEmails.length, 2);
  assert.deepEqual(sentEmails[0].to, ['reservations@tavernon3.com']);
  assert.equal(sentEmails[0].reply_to, 'casey@example.com');
  assert.match(String(sentEmails[0].text), /Window booth/);
  assert.deepEqual(sentEmails[1].to, ['casey@example.com']);
  assert.match(String(sentEmails[1].text), /Thank you for your reservation request/);
  assert.match(String(sentEmails[1].text), /not a confirmed reservation/);
  assert.match(String(sentEmails[1].text), /contact you to confirm/);
});

test('rejects invalid reservation details without sending email', async () => {
  let sendCount = 0;
  globalThis.fetch = async () => {
    sendCount += 1;
    return new Response(null, { status: 200 });
  };

  const response = await handleReservationRequest(
    createRequest({ email: 'not-an-email', date: '2027-02-30' }),
    environment
  );

  assert.equal(response.status, 400);
  assert.equal(sendCount, 0);
});

test('reports provider failures without treating the request as sent', async () => {
  globalThis.fetch = async () => new Response(null, { status: 500 });

  const response = await handleReservationRequest(
    createRequest(),
    environment
  );

  assert.equal(response.status, 502);
});
