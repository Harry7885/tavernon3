import { handleApplicationRequest } from './application-email';
import { handleReservationRequest } from './reservation-email';

interface Env {
  APPLICATION_EMAIL?: string;
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/api/applications') {
      if (request.method !== 'POST') {
        return Response.json(
          { error: 'Method not allowed.' },
          { status: 405, headers: { Allow: 'POST' } }
        );
      }
      return handleApplicationRequest(request, env);
    }
    if (url.pathname === '/api/reservations') {
      if (request.method !== 'POST') {
        return Response.json(
          { error: 'Method not allowed.' },
          { status: 405, headers: { Allow: 'POST' } }
        );
      }
      return handleReservationRequest(request, env);
    }

    if (url.pathname === '/rocky-hill-food') {
      const indexUrl = new URL('/', url);
      return env.ASSETS.fetch(new Request(indexUrl, request));
    }

    return env.ASSETS.fetch(request);
  },
};
