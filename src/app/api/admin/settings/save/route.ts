import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { dataService } from '@/lib/data-service';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const updated = await dataService.updateEvent(body);
    revalidatePath('/', 'layout');
    revalidatePath('/admin/settings');
    return NextResponse.json({ success: true, event: updated });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Error updating event settings';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
