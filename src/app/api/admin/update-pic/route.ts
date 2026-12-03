import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { dataService } from '@/lib/data-service';

const updatePicSchema = z.object({
  registrationId: z.string().min(1, 'Registration ID wajib disertakan.'),
  pic_name: z.string().min(2, 'Nama lengkap PIC wajib diisi (min. 2 karakter).'),
  pic_email: z.string().email('Format email PIC tidak valid.'),
  pic_whatsapp: z.string().min(8, 'Nomor WhatsApp PIC minimal 8 digit.'),
  notes: z.string().nullable().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = updatePicSchema.safeParse(body);

    if (!parsed.success) {
      const msg = parsed.error.issues.map(i => i.message).join(', ');
      return NextResponse.json({ success: false, error: msg }, { status: 400 });
    }

    const { registrationId, pic_name, pic_email, pic_whatsapp, notes } = parsed.data;
    const result = await dataService.adminUpdateRegistrationPic(registrationId, {
      pic_name,
      pic_email,
      pic_whatsapp,
      notes,
    });

    if (!result.success) {
      return NextResponse.json({ success: false, error: result.error }, { status: 400 });
    }

    revalidatePath('/admin/registrations');
    revalidatePath(`/admin/registrations/${registrationId}`);
    revalidatePath('/admin/participants');
    revalidatePath('/admin/dashboard');

    return NextResponse.json({ success: true, registration: result.registration });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Error updating registration PIC';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}

