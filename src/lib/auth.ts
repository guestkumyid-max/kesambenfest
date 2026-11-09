import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export const ADMIN_COOKIE_NAME = 'admin_session';
const DEFAULT_SECRET = '9f8c6e2a1b7d5f4c3e8a2b1d7f6e5c4a3b2d1e0f9c8b7a6d5e4f3a2b1c0d9e8f';

export interface AdminSessionPayload {
  email: string;
  role: 'SUPER_ADMIN' | 'ADMIN' | 'VERIFIER';
  iat: number;
  exp: number;
}

function getSecretKey(): string {
  return process.env.AUTH_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || DEFAULT_SECRET;
}

function base64UrlEncode(str: string): string {
  return Buffer.from(str, 'utf-8').toString('base64url');
}

function base64UrlDecode(str: string): string {
  return Buffer.from(str, 'base64url').toString('utf-8');
}

async function getCryptoKey(usage: KeyUsage[]): Promise<CryptoKey> {
  const secret = getSecretKey();
  const enc = new TextEncoder();
  return await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    usage
  );
}

/**
 * Create a cryptographically signed HMAC-SHA256 session token
 */
export async function createAdminToken(data: { email: string; role?: 'SUPER_ADMIN' | 'ADMIN' | 'VERIFIER' }): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const exp = now + 7 * 24 * 3600; // 7 days expiration

  const payload: AdminSessionPayload = {
    email: data.email.toLowerCase().trim(),
    role: data.role || 'SUPER_ADMIN',
    iat: now,
    exp,
  };

  const b64Payload = base64UrlEncode(JSON.stringify(payload));
  const key = await getCryptoKey(['sign']);
  const enc = new TextEncoder();
  const sigBuffer = await crypto.subtle.sign('HMAC', key, enc.encode(b64Payload));
  const signature = Buffer.from(sigBuffer).toString('base64url');

  return `${b64Payload}.${signature}`;
}

/**
 * Verify a signed session token. Returns payload if valid, null if invalid/expired/tampered.
 */
export async function verifyAdminToken(token?: string | null): Promise<AdminSessionPayload | null> {
  if (!token || typeof token !== 'string') return null;

  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [b64Payload, signature] = parts;
  if (!b64Payload || !signature) return null;

  try {
    const key = await getCryptoKey(['verify']);
    const enc = new TextEncoder();
    const sigBuffer = Buffer.from(signature, 'base64url');

    const isValid = await crypto.subtle.verify('HMAC', key, sigBuffer, enc.encode(b64Payload));
    if (!isValid) return null;

    const jsonStr = base64UrlDecode(b64Payload);
    const payload = JSON.parse(jsonStr) as AdminSessionPayload;

    const now = Math.floor(Date.now() / 1000);
    if (!payload.exp || payload.exp < now) {
      return null; // Expired
    }

    return payload;
  } catch {
    return null;
  }
}

/**
 * Set httpOnly secure session cookie
 */
export function setAdminSessionCookie(res: NextResponse, token: string): void {
  const isProduction = process.env.NODE_ENV === 'production';
  res.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: token,
    httpOnly: true,
    secure: isProduction,
    sameSite: 'lax',
    path: '/',
    maxAge: 7 * 24 * 3600, // 7 days
  });
}

/**
 * Clear admin session cookie
 */
export function clearAdminSessionCookie(res: NextResponse): void {
  res.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: '',
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
}

/**
 * Read and verify session from server components or server actions
 */
export async function getAdminSession(): Promise<AdminSessionPayload | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    return await verifyAdminToken(token);
  } catch {
    return null;
  }
}
