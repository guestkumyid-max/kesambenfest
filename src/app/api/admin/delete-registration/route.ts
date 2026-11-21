import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { dataService } from '@/lib/data-service';

export async function POST(req: NextRequest) {
  try {
    const { registrationId, confirmation } = await req.json();

    if (!registrationId) {
      return NextResponse.json({ success: false, error: 'Registration ID wajib disertakan.' }, { status: 400 });
    }

    if (String(confirmation).trim().toUpperCase() !== 'DELETE') {
      return NextResponse.json(
        { success: false, error: 'Konfirmasi tidak valid. Harap ketik "DELETE" dengan tepat.' },
        { status: 400 }
      );
    }

    const result = await dataService.adminDeleteRegistration(registrationId);

    if (!result.success) {
      return NextResponse.json({ success: false, error: result.error }, { status: 400 });
    }

    // Purge server caches so participants, registrations, and dashboard instantly update
    revalidatePath('/admin/participants');
    revalidatePath('/admin/dashboard');
    revalidatePath('/admin/registrations');

    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Error deleting registration';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}

