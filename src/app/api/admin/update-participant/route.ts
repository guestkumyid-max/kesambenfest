import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { dataService } from '@/lib/data-service';

const updateParticipantSchema = z.object({
  participantId: z.string().min(1, 'ID Peserta wajib disertakan.'),
  registrationId: z.string().optional(),
  full_name: z.string().min(2, 'Nama lengkap peserta wajib diisi (min. 2 karakter).'),
  bib_name: z.string().max(16, 'Nama di BIB maksimal 16 karakter.').nullable().optional(),
  email: z.string().email('Format email peserta tidak valid.'),
  whatsapp: z.string().nullable().optional(),
  birth_date: z.string().min(1, 'Tanggal lahir wajib diisi.'),
  gender: z.enum(['L', 'P']),
  identity_type: z.enum(['KTP', 'KK', 'Kartu Pelajar', 'SIM', 'Paspor', '-']).default('KTP'),
  identity_number: z.string().min(1, 'Nomor identitas wajib diisi (atau isi "-" jika kosong).'),
  category_variant: z.string().nullable().optional(),
  jersey_size: z.enum(['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL']),
  blood_type: z.enum(['A', 'B', 'AB', 'O', '-', 'TIDAK_TAHU']).nullable().optional(),
  community: z.string().nullable().optional(),
  emergency_name: z.string().min(2, 'Nama kontak darurat wajib diisi.'),
  emergency_relation: z.string().min(1, 'Hubungan kontak darurat wajib diisi.'),
  emergency_phone: z.string().min(6, 'Nomor HP kontak darurat minimal 6 karakter.'),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = updateParticipantSchema.safeParse(body);

    if (!parsed.success) {
      const msg = parsed.error.issues.map(i => i.message).join(', ');
      return NextResponse.json({ success: false, error: msg }, { status: 400 });
    }

    const { participantId, registrationId, ...fields } = parsed.data;
    const result = await dataService.adminUpdateParticipant(participantId, fields);

    if (!result.success) {
      return NextResponse.json({ success: false, error: result.error }, { status: 400 });
    }

    revalidatePath('/admin/participants');
    revalidatePath('/admin/registrations');
    revalidatePath('/admin/dashboard');
    if (registrationId) {
      revalidatePath(`/admin/registrations/${registrationId}`);
    }

    return NextResponse.json({ success: true, participant: result.participant });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Error updating participant';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}

