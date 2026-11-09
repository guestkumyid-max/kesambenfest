import { NextRequest, NextResponse } from 'next/server';
import { dataService } from '@/lib/data-service';

export async function POST(req: NextRequest) {
  try {
    const { code, packageId } = await req.json();

    if (!code || !packageId) {
      return NextResponse.json({ valid: false, message: 'Kode voucher dan paket wajib disertakan.' }, { status: 400 });
    }

    const pkg = await dataService.getPackageById(packageId);
    if (!pkg) {
      return NextResponse.json({ valid: false, message: 'Paket tidak ditemukan.' }, { status: 404 });
    }

    const result = await dataService.validateVoucher(code, pkg.price);
    return NextResponse.json(result);
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Error validating voucher';
    return NextResponse.json({ valid: false, message: msg }, { status: 500 });
  }
}
