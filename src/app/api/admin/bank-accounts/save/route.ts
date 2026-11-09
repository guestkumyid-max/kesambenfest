import { NextRequest, NextResponse } from 'next/server';
import { dataService } from '@/lib/data-service';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const saved = await dataService.saveBankAccount(body);
    return NextResponse.json({ success: true, bankAccount: saved });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Error saving bank account';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
