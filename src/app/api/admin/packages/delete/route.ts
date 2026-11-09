import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { dataService } from '@/lib/data-service';

export async function POST(req: NextRequest) {
  try {
    const { id } = await req.json();

    if (!id) {
      return NextResponse.json({ success: false, error: 'ID paket diperlukan' }, { status: 400 });
    }

    const result = await dataService.deletePackage(id);

    if (!result.success) {
      // If foreign key constraint or error
      return NextResponse.json(
        {
          success: false,
          error:
            result.error?.includes('foreign key') || result.error?.includes('constraint')
              ? 'Paket ini tidak dapat dihapus karena sudah memiliki riwayat pendaftaran peserta. Silakan ubah status menjadi Nonaktif.'
              : result.error || 'Gagal menghapus paket tiket.',
        },
        { status: 400 }
      );
    }

    // Revalidate paths so changes show up immediately everywhere
    revalidatePath('/');
    revalidatePath('/packages');
    revalidatePath('/admin/packages');
    revalidatePath('/admin/dashboard');

    return NextResponse.json({ success: true, message: 'Paket berhasil dihapus' });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Error deleting package';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
