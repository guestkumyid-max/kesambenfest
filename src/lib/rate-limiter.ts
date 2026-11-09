import { NextRequest } from 'next/server';

interface RateLimitRecord {
  failedCount: number;
  lockedUntil: number | null;
  firstAttemptAt: number;
}

// Global in-memory cache for IP-based rate limiting
const ipStore = new Map<string, RateLimitRecord>();

const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 15 * 60 * 1000; // 15 minutes
const WINDOW_DURATION_MS = 15 * 60 * 1000; // 15 minutes window

// Clean up stale records periodically
setInterval(() => {
  const now = Date.now();
  for (const [ip, record] of ipStore.entries()) {
    if (record.lockedUntil && record.lockedUntil < now) {
      ipStore.delete(ip);
    } else if (now - record.firstAttemptAt > WINDOW_DURATION_MS && !record.lockedUntil) {
      ipStore.delete(ip);
    }
  }
}, 5 * 60 * 1000);

export function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    const list = forwarded.split(',');
    if (list[0]) return list[0].trim();
  }
  const realIp = req.headers.get('x-real-ip');
  if (realIp) return realIp.trim();
  return '127.0.0.1';
}

export function checkLoginRateLimit(ip: string): {
  allowed: boolean;
  remainingAttempts: number;
  retryAfterSeconds?: number;
} {
  const now = Date.now();
  const record = ipStore.get(ip);

  if (!record) {
    return { allowed: true, remainingAttempts: MAX_FAILED_ATTEMPTS };
  }

  // Check if currently locked out
  if (record.lockedUntil) {
    if (now < record.lockedUntil) {
      const retryAfterSeconds = Math.ceil((record.lockedUntil - now) / 1000);
      return {
        allowed: false,
        remainingAttempts: 0,
        retryAfterSeconds,
      };
    } else {
      // Lockout expired, reset record
      ipStore.delete(ip);
      return { allowed: true, remainingAttempts: MAX_FAILED_ATTEMPTS };
    }
  }

  // Check if window has expired
  if (now - record.firstAttemptAt > WINDOW_DURATION_MS) {
    ipStore.delete(ip);
    return { allowed: true, remainingAttempts: MAX_FAILED_ATTEMPTS };
  }

  const remaining = Math.max(0, MAX_FAILED_ATTEMPTS - record.failedCount);
  return { allowed: remaining > 0, remainingAttempts: remaining };
}

export function recordFailedLogin(ip: string): {
  remainingAttempts: number;
  isLocked: boolean;
  retryAfterSeconds?: number;
} {
  const now = Date.now();
  const record = ipStore.get(ip);

  if (!record || now - record.firstAttemptAt > WINDOW_DURATION_MS) {
    ipStore.set(ip, {
      failedCount: 1,
      lockedUntil: null,
      firstAttemptAt: now,
    });
    return { remainingAttempts: MAX_FAILED_ATTEMPTS - 1, isLocked: false };
  }

  record.failedCount += 1;

  if (record.failedCount >= MAX_FAILED_ATTEMPTS) {
    record.lockedUntil = now + LOCKOUT_DURATION_MS;
    const retryAfterSeconds = Math.ceil(LOCKOUT_DURATION_MS / 1000);
    return {
      remainingAttempts: 0,
      isLocked: true,
      retryAfterSeconds,
    };
  }

  return {
    remainingAttempts: Math.max(0, MAX_FAILED_ATTEMPTS - record.failedCount),
    isLocked: false,
  };
}

export function resetLoginRateLimit(ip: string): void {
  ipStore.delete(ip);
}

