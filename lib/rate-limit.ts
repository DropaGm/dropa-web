/**
 * Minimal fixed-window rate limiter kept in memory.
 *
 * Limits are per server instance and reset on restart. That is enough to stop
 * a single bot hammering the form on one server (a VPS, or a warm serverless
 * instance). For multi-instance or serverless hosting at scale, switch to a
 * shared store (e.g. Redis / Upstash) or the host's built-in rate limiting.
 */
type Window = { count: number; resetAt: number };

const windows = new Map<string, Window>();

export function rateLimit(key: string, { limit, windowMs }: { limit: number; windowMs: number }): boolean {
  const now = Date.now();

  // Opportunistic cleanup so the map can't grow without bound.
  if (windows.size > 5_000) {
    for (const [k, w] of windows) if (w.resetAt <= now) windows.delete(k);
  }

  const current = windows.get(key);
  if (!current || current.resetAt <= now) {
    windows.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (current.count >= limit) return false;
  current.count += 1;
  return true;
}
