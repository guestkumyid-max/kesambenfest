import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { dataService } from '@/lib/data-service';

export async function POST(req: NextRequest) {
  try {
    const { id } = await req.json();

    if (!id) {
      return NextResponse.json({ success: false, error: 'Voucher ID wajib disertakan.' }, { status: 400 });
    }

    const result = await dataService.deleteVoucher(id);
    if (!result.success) {
      return NextResponse.json({ success: false, error: result.error || 'Gagal menghapus voucher.' }, { status: 400 });
    }

    revalidatePath('/admin/vouchers');
    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Error deleting voucher';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
