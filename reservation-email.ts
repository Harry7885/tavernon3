export interface ReservationEmailEnvironment {
  APPLICATION_EMAIL?: string;
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
}

interface ReservationRequest {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  partySize: string;
  note: string;
}

const defaultApplicationEmail = 'tavernon3ct@gmail.com';
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const reservationTimes = new Set([
  '11:00 AM',
  '11:30 AM',
  '12:30 PM',
  '1:30 PM',
  '5:30 PM',
  '6:30 PM',
  '7:30 PM',
  '8:30 PM',
  '9:30 PM',
]);
const partySizes = new Set(['1', '2', '3', '4', '5', '6', '8']);

function jsonResponse(status: number, body: Record<string, string>): Response {
  return Response.json(body, { status });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseReservation(value: unknown): ReservationRequest | null {
  if (!isRecord(value)) return null;

  const { name, email, phone, date, time, partySize, note } = value;
  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof phone !== 'string' ||
    typeof date !== 'string' ||
    typeof time !== 'string' ||
    typeof partySize !== 'string' ||
    typeof note !== 'string'
  ) {
    return null;
  }

  const reservation = {
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    date: date.trim(),
    time: time.trim(),
    partySize: partySize.trim(),
    note: note.trim(),
  };
  const parsedDate = new Date(`${reservation.date}T00:00:00.000Z`);

  if (
    reservation.name.length < 2 ||
    reservation.name.length > 100 ||
    /[\r\n]/.test(reservation.name) ||
    reservation.email.length > 254 ||
    !emailPattern.test(reservation.email) ||
    reservation.phone.length > 30 ||
    reservation.note.length > 500 ||
    !/^\d{4}-\d{2}-\d{2}$/.test(reservation.date) ||
    Number.isNaN(parsedDate.getTime()) ||
    parsedDate.toISOString().slice(0, 10) !== reservation.date ||
    !reservationTimes.has(reservation.time) ||
    !partySizes.has(reservation.partySize)
  ) {
    return null;
  }

  return reservation;
}

export async function handleReservationRequest(
  request: Request,
  env: ReservationEmailEnvironment
): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonResponse(400, {
      error: 'Please check the reservation details and try again.',
    });
  }

  const reservation = parseReservation(body);
  if (!reservation) {
    return jsonResponse(400, {
      error: 'Please check the reservation details and try again.',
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
    console.error('Reservation email is not configured.');
    return jsonResponse(503, {
      error:
        'Reservation requests are temporarily unavailable. Please call the restaurant directly.',
    });
  }

  const subject =
    `Reservation request - ${reservation.partySize} guests, ${reservation.date} (${reservation.name})`
      .replace(/[\r\n]/g, ' ')
      .slice(0, 200);
  const details = [
    `Name: ${reservation.name}`,
    `Email: ${reservation.email}`,
    `Phone: ${reservation.phone || 'Not provided'}`,
    `Date: ${reservation.date}`,
    `Time: ${reservation.time}`,
    `Guests: ${reservation.partySize}`,
    `Seating or note: ${reservation.note || 'Not provided'}`,
  ].join('\n\n');
  const emails = [
    {
      from,
      to: [applicationEmail],
      reply_to: reservation.email,
      subject,
      text: `New reservation request\n\n${details}`,
    },
    {
      from,
      to: [reservation.email],
      subject: 'Thank you for your reservation request at Tavern on 3',
      text:
        `Hi ${reservation.name},\n\n` +
        `Thank you for your reservation request at Tavern on 3. We received your request for ` +
        `${reservation.partySize} ${reservation.partySize === '1' ? 'guest' : 'guests'} ` +
        `on ${reservation.date} at ${reservation.time}.\n\n` +
        `This is a request, not a confirmed reservation. Our team will review availability and contact you to confirm your reservation.\n\n` +
        `We look forward to seeing you,\nTavern on 3`,
    },
  ];

  try {
    const responses = await Promise.all(
      emails.map((email) =>
        fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(email),
        })
      )
    );
    const failedResponse = responses.find((response) => !response.ok);
    if (failedResponse) {
      console.error(
        `Reservation email provider returned ${failedResponse.status}.`
      );
      return jsonResponse(502, {
        error:
          'We could not send your reservation request right now. Please try again or call the restaurant directly.',
      });
    }
    return jsonResponse(202, {
      message: 'Reservation request sent successfully.',
    });
  } catch (error) {
    console.error('Reservation email delivery failed.', error);
    return jsonResponse(502, {
      error:
        'We could not send your reservation request right now. Please try again or call the restaurant directly.',
    });
  }
}
