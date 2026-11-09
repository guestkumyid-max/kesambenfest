import { NextRequest, NextResponse } from 'next/server';
import { dataService } from '@/lib/data-service';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const saved = await dataService.saveMediaPartner(body);
    return NextResponse.json({ success: true, mediaPartner: saved });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Error saving media partner';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
