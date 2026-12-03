/**
 * Shared client & server email domain validation to block dummy, reserved,
 * and disposable email addresses (e.g. @example.com, @test.com, @mailinator.com).
 */

export const BLOCKED_EMAIL_DOMAINS = new Set<string>([
  // IANA reserved / documentation / testing domains
  'example.com',
  'example.org',
  'example.net',
  'example.edu',
  'test.com',
  'testing.com',
  'sample.com',
  'domain.com',
  'email.com',
  'mail.com.test',
  'invalid',
  'localhost',
  'localhost.localdomain',
  'yoursite.com',
  'yourdomain.com',
  'company.com',
  'dummy.com',
  'fake.com',
  'asdf.com',
  'qwerty.com',
  'xxx.com',

  // Common disposable / temporary email providers
  'mailinator.com',
  'mailinator.net',
  'yopmail.com',
  'yopmail.fr',
  'yopmail.net',
  'guerrillamail.com',
  'guerrillamail.info',
  'guerrillamail.net',
  'guerrillamail.org',
  'guerrillamail.biz',
  'guerrillamail.de',
  'sharklasers.com',
  'grr.la',
  'tempmail.com',
  'temp-mail.org',
  'temp-mail.io',
  'temp-mail.ru',
  '10minutemail.com',
  '10minutemail.net',
  '10minmail.com',
  'throwawaymail.com',
  'trashmail.com',
  'trashmail.net',
  'fakeinbox.com',
  'dispostable.com',
  'getnada.com',
  'nada.email',
  'mohmal.com',
  'maildrop.cc',
  'mintemail.com',
  'burnermail.io',
  'tempr.email',
  'discard.email',
  'mailnesia.com',
  'mytemp.email',
  'tmpmail.org',
  'tmpmail.net',
  'emailondeck.com',
  'getairmail.com',
  'inboxbear.com',
]);

const BLOCKED_TLDS = ['.example', '.test', '.invalid', '.localhost', '.local', '.onion'];

const UNSUPPORTED_DELIVERY_DOMAINS = new Set<string>([
  'icloud.com',
  'me.com',
  'mac.com',
]);

export function extractEmailDomain(email: string): string {
  const parts = email.trim().toLowerCase().split('@');
  if (parts.length !== 2) return '';
  return parts[1].trim();
}

export function isUnsupportedDeliveryDomain(email: string): boolean {
  const domain = extractEmailDomain(email);
  return Boolean(domain && UNSUPPORTED_DELIVERY_DOMAINS.has(domain));
}

export function isBlockedEmailDomain(email: string): boolean {
  const domain = extractEmailDomain(email);
  if (!domain) return true;

  if (BLOCKED_EMAIL_DOMAINS.has(domain)) {
    return true;
  }

  // Catch subdomains of blocked domains (e.g. foo.example.com, sub.mailinator.com)
  for (const blocked of BLOCKED_EMAIL_DOMAINS) {
    if (domain.endsWith(`.${blocked}`)) {
      return true;
    }
  }

  for (const tld of BLOCKED_TLDS) {
    if (domain === tld.slice(1) || domain.endsWith(tld)) {
      return true;
    }
  }

  return false;
}

export function validateEmailBasicClient(email: string): { valid: boolean; reason?: string } {
  const trimmed = email.trim().toLowerCase();
  if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
    return { valid: false, reason: 'Format email tidak valid.' };
  }

  if (isUnsupportedDeliveryDomain(trimmed)) {
    const domain = extractEmailDomain(trimmed);
    return {
      valid: false,
      reason: `Email "@${domain}" tidak dapat digunakan karena sering gagal menerima email konfirmasi pendaftaran. Harap gunakan alamat email Gmail, Yahoo, atau provider lain.`,
    };
  }

  if (isBlockedEmailDomain(trimmed)) {
    const domain = extractEmailDomain(trimmed);
    return {
      valid: false,
      reason: `Domain email "@${domain}" tidak diperbolehkan. Harap gunakan alamat email aktif pribadi (seperti Gmail, Yahoo, atau email resmi Anda).`,
    };
  }

  return { valid: true };
}

