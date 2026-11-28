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
      return await handleWsEcho(request, env);
    }
    if (url.pathname.startsWith('/api/')) {
      return withSecurityHeaders(jsonError('Not found', 404));
    }

    return withSecurityHeaders(await env.ASSETS.fetch(request));
  },
};
