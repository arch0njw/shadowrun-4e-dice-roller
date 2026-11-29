import type { Env } from './env';

/**
 * A simple echo room that demonstrates hibernatable WebSockets on Durable
 * Objects' free plan. Durable Objects bill only while actively handling a
 * message, so a hibernating room's active duration drops to zero between
 * messages.
 */
export class TeamRoom implements DurableObject {
  constructor(
    private readonly ctx: DurableObjectState,
    private readonly env: Env,
  ) {
    /*
     * Answers a client's `ping` keepalive with `pong` without waking the
     * object, so an idle room still hibernates between messages.
     */
    this.ctx.setWebSocketAutoResponse(
      new WebSocketRequestResponsePair('ping', 'pong'),
    );
  }

  fetch(request: Request): Response {
    if (request.headers.get('Upgrade') !== 'websocket') {
      return new Response('Expected a WebSocket upgrade', { status: 426 });
    }
    const pair = new WebSocketPair();
    const client = pair[0];
    const server = pair[1];
    this.ctx.acceptWebSocket(server);
    return new Response(null, { status: 101, webSocket: client });
  }

  webSocketMessage(ws: WebSocket, message: ArrayBuffer | string): void {
    ws.send(message);
  }

  webSocketClose(ws: WebSocket, code: number, reason: string): void {
    ws.close(code, reason);
  }
}
