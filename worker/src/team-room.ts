import type { Env } from './env';

/**
 * A simple echo room that demonstrates the use of Durable Objects with WebSockets.
 *
 * @remarks This is a stand-in that proves hibernatable WebSockets work on the
 * free plan, before the real room protocol is implemented on top of this class.
 * Durable Objects bill only while actively handling a message, so a hibernating
 * room's active duration drops to zero between messages.

 */
export class TeamRoom implements DurableObject {
  constructor(
    private readonly ctx: DurableObjectState,
    private readonly env: Env,
  ) {
    // 20s client ping keeps the socket open; this auto-responds with pong
    // without waking the object, so idle rooms still hibernate.
    this.ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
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
