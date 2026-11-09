import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { dataService } from '@/lib/data-service';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (!body || !body.name || !body.name.trim()) {
      return NextResponse.json({ success: false, error: 'Nama paket tiket wajib diisi.' }, { status: 400 });
    }

    const saved = await dataService.savePackage(body);

    // Revalidate paths so changes show up immediately across the entire site
    revalidatePath('/');
    revalidatePath('/packages');
    revalidatePath('/admin/packages');
    revalidatePath('/admin/dashboard');

    return NextResponse.json({ success: true, package: saved });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Gagal menyimpan paket tiket.';
    return NextResponse.json({ success: false, error: msg }, { status: 400 });
  }
}
