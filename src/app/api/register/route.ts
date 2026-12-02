import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { dataService } from '@/lib/data-service';
import { validateEmailDeliverabilityServer } from '@/lib/email-validation-server';

// Lightweight per-IP sliding window rate limiter to stop bot floods
const globalRateStore = globalThis as typeof globalThis & {
  _registerRateLimit?: Map<string, number[]>;
};
if (!globalRateStore._registerRateLimit) {
  globalRateStore._registerRateLimit = new Map<string, number[]>();
}

function checkRateLimit(ip: string): boolean {
  const store = globalRateStore._registerRateLimit!;
  const now = Date.now();
  const windowMs = 10 * 60 * 1000; // 10 minutes
  const maxAttempts = 10;

  if (store.size > 1000) {
    for (const [key, timestamps] of store.entries()) {
      const recent = timestamps.filter(t => now - t < windowMs);
      if (recent.length === 0) store.delete(key);
      else store.set(key, recent);
    }
  }

  const timestamps = (store.get(ip) || []).filter(t => now - t < windowMs);
  if (timestamps.length >= maxAttempts) {
    return false;
  }
  timestamps.push(now);
  store.set(ip, timestamps);
  return true;
}

const participantSchema = z.object({
  fullName: z.string().min(2, 'Nama lengkap peserta wajib diisi'),
  bibName: z.string().max(16, 'Nama di BIB maksimal 16 karakter').optional(),
  categoryVariant: z.string().optional(),
  birthDate: z.string().min(1, 'Tanggal lahir wajib diisi'),
  gender: z.enum(['L', 'P']),
  identityType: z.enum(['KTP', 'KK', 'Kartu Pelajar', 'SIM', 'Paspor', '-']).optional().default('KTP'),
  identityNumber: z.string().optional().default('-'),
  email: z.string().email('Format email peserta tidak valid'),
  whatsapp: z.string().optional(),
  jerseySize: z.enum(['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL']).optional().default('M'),
  bloodType: z.enum(['A', 'B', 'AB', 'O', '-', 'TIDAK_TAHU']).optional(),
  community: z.string().optional(),
  emergencyName: z.string().min(2, 'Nama kontak darurat wajib diisi'),
  emergencyRelation: z.string().min(2, 'Hubungan kontak darurat wajib diisi'),
  emergencyPhone: z.string().min(6, 'Nomor HP kontak darurat wajib diisi'),
});

const registrationSchema = z.object({
  packageId: z.string().min(1, 'ID Paket wajib ada'),
  picName: z.string().min(2, 'Nama PIC penanggung jawab wajib diisi'),
  picEmail: z.string().email('Email PIC penanggung jawab tidak valid'),
  picWhatsapp: z.string().min(8, 'Nomor WhatsApp PIC wajib diisi'),
  voucherCode: z.string().optional(),
  notes: z.string().optional(),
  termsAccepted: z.boolean().refine(val => val === true, {
    message: 'Anda wajib menyetujui syarat dan ketentuan perlombaan',
  }),
  website: z.string().optional(), // Invisible honeypot field against bots
  participants: z.array(participantSchema).min(1, 'Minimal satu data peserta wajib diisi'),
});

export async function POST(req: NextRequest) {
  try {
    // 1. Rate-limit check by client IP
    const forwardedFor = req.headers.get('x-forwarded-for');
    const clientIp = forwardedFor ? forwardedFor.split(',')[0].trim() : 'unknown';
    if (clientIp !== 'unknown' && !checkRateLimit(clientIp)) {
      return NextResponse.json(
        { success: false, error: 'Terlalu banyak percobaan pendaftaran. Silakan tunggu beberapa menit.' },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parseResult = registrationSchema.safeParse(body);

    if (!parseResult.success) {
      const errorMsg = parseResult.error.issues.map((e: { message: string }) => e.message).join(', ');
      return NextResponse.json({ success: false, error: errorMsg }, { status: 400 });
    }

    const { packageId, picName, picEmail, picWhatsapp, voucherCode, notes, website, participants } = parseResult.data;

    // 2. Honeypot trap (real users never fill this hidden field)
    if (website && website.trim().length > 0) {
      return NextResponse.json(
        { success: false, error: 'Pendaftaran ditolak oleh sistem keamanan.' },
        { status: 400 }
      );
    }

    // 3. Validate email deliverability & block dummy/disposable domains (e.g. @example.com)
    const picEmailCheck = await validateEmailDeliverabilityServer(picEmail);
    if (!picEmailCheck.valid) {
      return NextResponse.json(
        { success: false, error: picEmailCheck.reason || 'Email PIC tidak valid.' },
        { status: 400 }
      );
    }

    for (let i = 0; i < participants.length; i++) {
      const pEmailCheck = await validateEmailDeliverabilityServer(participants[i].email);
      if (!pEmailCheck.valid) {
        return NextResponse.json(
          {
            success: false,
            error: `Peserta ke-${i + 1}: ${pEmailCheck.reason || 'Alamat email peserta tidak valid.'}`,
          },
          { status: 400 }
        );
      }
    }

    // Verify package existence and quota
    const pkg = await dataService.getPackageById(packageId);
    if (!pkg || !pkg.is_active) {
      return NextResponse.json({ success: false, error: 'Paket tiket tidak tersedia.' }, { status: 400 });
    }

    if (pkg.registered_count >= pkg.quota) {
      return NextResponse.json(
        { success: false, error: `Kuota untuk paket ${pkg.name} sudah habis (Sold Out).` },
        { status: 400 }
      );
    }

    // Event ini bertema Fun Run 5K tanpa batasan usia (terbuka untuk seluruh usia)

    // Call atomic creation in dataService (which runs duplicate checks, BIB & username assignment, and pricing recalculation)
    const result = await dataService.createRegistration({
      packageId,
      picName,
      picEmail,
      picWhatsapp,
      voucherCode,
      notes,
      participants: participants.map(p => ({
        fullName: p.fullName,
        bibName: (p.bibName || p.fullName).trim().slice(0, 16).toUpperCase(),
        categoryVariant: p.categoryVariant || pkg.name,
        birthDate: p.birthDate,
        gender: p.gender,
        identityType: p.identityType,
        identityNumber: p.identityNumber,
        email: p.email,
        whatsapp: p.whatsapp,
        jerseySize: p.jerseySize,
        bloodType: p.bloodType === 'TIDAK_TAHU' ? '-' : p.bloodType,
        community: p.community,
        emergencyName: p.emergencyName,
        emergencyRelation: p.emergencyRelation,
        emergencyPhone: p.emergencyPhone,
      })),
    });

    if (!result.success || !result.registration) {
      return NextResponse.json({ success: false, error: result.error || 'Gagal membuat pendaftaran' }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      registrationCode: result.registration.registration_code,
      accessToken: result.registration.access_token,
      paymentUrl: `/payment/${result.registration.access_token}`,
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Internal Server Error';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
