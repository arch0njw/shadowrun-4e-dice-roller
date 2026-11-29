import type { Env } from './env';
import { jsonResponse, jsonError } from './json';
import { withSecurityHeaders } from './security-headers';

export { TeamRoom } from './team-room';

const VERSION = '0.1.0';

async function handleHealth(env: Env): Promise<Response> {
  let db: boolean;
  try {
    await env.DB.prepare('SELECT 1').first();
    db = true;
  } catch {
    db = false;
  }
  return jsonResponse({ ok: true, version: VERSION, db });
}

/**
 * Routes a WebSocket upgrade to the TeamRoom Durable Object, using one
 * fixed room name: every caller currently lands in the same Durable Object.
 */
function handleWsEcho(request: Request, env: Env): Promise<Response> {
  const id = env.TEAM_ROOM.idFromName('echo-spike');
  const room = env.TEAM_ROOM.get(id);
  return room.fetch(request);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/health') {
      return withSecurityHeaders(await handleHealth(env));
    }
    if (url.pathname === '/ws-echo') {
      /*
       * Not wrapped in withSecurityHeaders: rebuilding a Response via its
       * constructor drops the `webSocket` pairing a 101 upgrade needs, so
       * this response must reach the caller unmodified.
       */
      return await handleWsEcho(request, env);
    }
    if (url.pathname.startsWith('/api/')) {
      return withSecurityHeaders(jsonError('Not found', 404));
    }

    return withSecurityHeaders(await env.ASSETS.fetch(request));
  },
};
