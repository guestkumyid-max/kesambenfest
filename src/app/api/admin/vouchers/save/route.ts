import { NextRequest, NextResponse } from 'next/server';
import { dataService } from '@/lib/data-service';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const saved = await dataService.saveVoucher(body);
    return NextResponse.json({ success: true, voucher: saved });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Error saving voucher';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
