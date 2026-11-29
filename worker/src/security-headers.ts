const CSP = "default-src 'self'; frame-ancestors 'none'";

/**
 * Adds HSTS, X-Content-Type-Options, Referrer-Policy, and CSP headers to a
 * response by rebuilding it via the Response constructor, which drops a 101
 * upgrade response's `webSocket` pairing — don't call this on one.
 */
export function withSecurityHeaders(response: Response): Response {
  const headers = new Headers(response.headers);
  headers.set(
    'Strict-Transport-Security',
    'max-age=63072000; includeSubDomains; preload',
  );
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('Content-Security-Policy', CSP);
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
