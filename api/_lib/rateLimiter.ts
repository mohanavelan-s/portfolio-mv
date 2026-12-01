import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';
import { RateLimitResult } from './types.js';

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS_PER_WINDOW = 5;

// In-memory fallback sliding window cache
const memoryStore = new Map<string, number[]>();

/**
 * Resets the in-memory store (primarily for unit tests).
 */
export function _resetMemoryStore(): void {
  memoryStore.clear();
}

/**
 * Safely extracts client IP from request headers.
 */
export function getClientIp(req: {
  headers: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
}): string {
  // 1. Cloudflare connecting IP
  const cfIp = req.headers['cf-connecting-ip'];
  if (typeof cfIp === 'string' && cfIp.trim()) {
    return cfIp.trim();
  }

  // 2. Vercel real IP
  const realIp = req.headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim();
  }

  // 3. Vercel forwarded IP
  const vercelFwd = req.headers['x-vercel-forwarded-for'];
  if (typeof vercelFwd === 'string' && vercelFwd.trim()) {
    return vercelFwd.split(',')[0].trim();
  }

  // 4. Standard X-Forwarded-For
  const xForwardedFor = req.headers['x-forwarded-for'];
  if (typeof xForwardedFor === 'string' && xForwardedFor.trim()) {
    return xForwardedFor.split(',')[0].trim();
  }
  if (Array.isArray(xForwardedFor) && xForwardedFor.length > 0) {
    return xForwardedFor[0].split(',')[0].trim();
  }

  // 5. Socket remote address
  return req.socket?.remoteAddress || '127.0.0.1';
}

let upstashRatelimitInstance: Ratelimit | null = null;
let upstashInitialized = false;

function getUpstashRatelimit(): Ratelimit | null {
  if (upstashInitialized) {
    return upstashRatelimitInstance;
  }

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (url && token) {
    try {
      const redis = new Redis({ url, token });
      upstashRatelimitInstance = new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(MAX_REQUESTS_PER_WINDOW, '15 m'),
        prefix: 'portfolio_contact',
      });
    } catch (err) {
      console.error('[RateLimiter] Error initializing Upstash Redis instance:', err instanceof Error ? err.message : 'Unknown');
      upstashRatelimitInstance = null;
    }
  }

  upstashInitialized = true;
  return upstashRatelimitInstance;
}

/**
 * Checks whether the client IP is rate limited.
 */
export async function checkRateLimit(ip: string): Promise<RateLimitResult> {
  const upstash = getUpstashRatelimit();

  if (upstash) {
    try {
      const { success, remaining, reset } = await upstash.limit(ip);
      const retryAfterSeconds = Math.max(1, Math.ceil((reset - Date.now()) / 1000));

      if (!success) {
        return {
          allowed: false,
          status: 'rate_limited',
          retryAfter: retryAfterSeconds,
          remaining: 0,
        };
      }

      return {
        allowed: true,
        status: 'allowed',
        remaining,
      };
    } catch (err) {
      // Fail safely: If the external rate-limiting service is configured but fails,
      // return error status to prevent unthrottled abuse.
      console.error('[RateLimiter] Shared rate limiter service failure:', err instanceof Error ? err.message : 'Unknown');
      return {
        allowed: false,
        status: 'error',
      };
    }
  }

  // Fallback: In-memory sliding window limiter
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  // Retrieve existing timestamps for IP
  const timestamps = (memoryStore.get(ip) || []).filter((ts) => ts > windowStart);

  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    const oldestTimestamp = timestamps[0];
    const retryAfterSeconds = Math.max(1, Math.ceil((oldestTimestamp + RATE_LIMIT_WINDOW_MS - now) / 1000));
    memoryStore.set(ip, timestamps);
    return {
      allowed: false,
      status: 'rate_limited',
      retryAfter: retryAfterSeconds,
      remaining: 0,
    };
  }

  timestamps.push(now);
  memoryStore.set(ip, timestamps);

  // Periodically clean up stale entries in memoryStore
  if (memoryStore.size > 1000) {
    for (const [key, list] of memoryStore.entries()) {
      const valid = list.filter((ts) => ts > windowStart);
      if (valid.length === 0) {
        memoryStore.delete(key);
      } else {
        memoryStore.set(key, valid);
      }
    }
  }

  return {
    allowed: true,
    status: 'allowed',
    remaining: MAX_REQUESTS_PER_WINDOW - timestamps.length,
  };
}
