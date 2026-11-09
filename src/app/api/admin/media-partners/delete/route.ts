import { NextRequest, NextResponse } from 'next/server';
import { dataService } from '@/lib/data-service';

export async function POST(req: NextRequest) {
  try {
    const { id } = await req.json();

    if (!id) {
      return NextResponse.json({ success: false, error: 'Media partner ID wajib disertakan.' }, { status: 400 });
    }

    const result = await dataService.deleteMediaPartner(id);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'Gagal menghapus mitra.' },
        { status: 400 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Error deleting media partner';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}

