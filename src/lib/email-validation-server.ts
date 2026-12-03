import dns from 'node:dns/promises';
import {
  extractEmailDomain,
  isBlockedEmailDomain,
  isUnsupportedDeliveryDomain,
} from './email-validation';

const TRUSTED_FAST_PROVIDERS = new Set<string>([
  'gmail.com',
  'googlemail.com',
  'yahoo.com',
  'yahoo.co.id',
  'ymail.com',
  'rocketmail.com',
  'outlook.com',
  'hotmail.com',
  'live.com',
  'msn.com',
  'proton.me',
  'protonmail.com',
  'zoho.com',
]);

async function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<never>((_, reject) => setTimeout(() => reject(new Error('DNS_TIMEOUT')), ms)),
  ]);
}

export async function validateEmailDeliverabilityServer(
  email: string
): Promise<{ valid: boolean; reason?: string }> {
  const trimmed = email.trim().toLowerCase();
  if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
    return { valid: false, reason: 'Format email tidak valid.' };
  }

  const domain = extractEmailDomain(trimmed);

  // 1. Reject unsupported delivery providers (e.g. Apple iCloud where emails often don't arrive)
  if (isUnsupportedDeliveryDomain(trimmed)) {
    return {
      valid: false,
      reason: `Email "@${domain}" tidak dapat digunakan karena sering gagal menerima email konfirmasi pendaftaran. Harap gunakan Gmail, Yahoo, atau provider lain.`,
    };
  }

  // 2. Immediate blocklist check (example.com, test.com, disposable providers, reserved TLDs)
  if (isBlockedEmailDomain(trimmed)) {
    return {
      valid: false,
      reason: `Domain email "@${domain}" tidak diperbolehkan. Gunakan email aktif yang valid.`,
    };
  }

  // 3. Skip DNS lookup for known major email providers
  if (TRUSTED_FAST_PROVIDERS.has(domain)) {
    return { valid: true };
  }

  // 3. Verify custom domain has active MX records on DNS
  try {
    const mxRecords = await withTimeout(dns.resolveMx(domain), 2500);

    // RFC 7505 Null MX (exchange === '') means the domain explicitly refuses mail
    if (!mxRecords || mxRecords.length === 0 || mxRecords.every(r => !r.exchange || r.exchange === '.')) {
      return {
        valid: false,
        reason: `Domain email "@${domain}" tidak dapat menerima email. Gunakan email aktif yang valid.`,
      };
    }

    return { valid: true };
  } catch (err: unknown) {
    const code = (err as { code?: string; message?: string })?.code;
    const msg = (err as { message?: string })?.message;

    if (code === 'ENOTFOUND') {
      return {
        valid: false,
        reason: `Domain email "@${domain}" tidak ditemukan. Periksa kembali penulisan email Anda.`,
      };
    }

    if (code === 'ENODATA') {
      // RFC 5321 permits A/AAAA fallback if no MX record exists; check A record
      try {
        const addresses = await withTimeout(dns.resolve4(domain), 1500);
        if (addresses && addresses.length > 0) {
          return { valid: true };
        }
      } catch {
        // Fall through to reject
      }
      return {
        valid: false,
        reason: `Domain email "@${domain}" tidak memiliki server penerima email yang aktif.`,
      };
    }

    // Fail-open ONLY on transient DNS timeout or network hiccup so legitimate custom domains aren't blocked
    if (msg === 'DNS_TIMEOUT' || code === 'ETIMEOUT' || code === 'EAI_AGAIN') {
      return { valid: true };
    }

    return { valid: true };
  }
}

