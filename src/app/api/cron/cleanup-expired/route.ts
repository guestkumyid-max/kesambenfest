import { NextRequest, NextResponse } from 'next/server';
import { dataService } from '@/lib/data-service';

export async function GET(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization');
    const cronSecret = process.env.CRON_SECRET || 'super_secret_cron_token_2026';

    // Verify bearer token or query param
    const { searchParams } = new URL(req.url);
    const key = searchParams.get('key');

    if (authHeader !== `Bearer ${cronSecret}` && key !== cronSecret) {
      return NextResponse.json({ success: false, error: 'Unauthorized cron call' }, { status: 401 });
    }

    const expiredCount = await dataService.cleanupExpiredRegistrations();

    return NextResponse.json({
      success: true,
      message: `Berhasil membersihkan pendaftaran kedaluwarsa.`,
      expiredCount,
      timestamp: new Date().toISOString(),
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Error in cleanup expired registrations';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
