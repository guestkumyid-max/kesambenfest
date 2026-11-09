import { NextRequest, NextResponse } from 'next/server';
import { dataService } from '@/lib/data-service';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const code = searchParams.get('code');

    if (!code) {
      return NextResponse.json({ success: false, error: 'Kode pendaftaran wajib diisi.' }, { status: 400 });
    }

    const reg = await dataService.getRegistrationByCode(code);

    if (!reg) {
      return NextResponse.json(
        { success: false, error: 'Pendaftaran tidak ditemukan dengan kode tersebut.' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      accessToken: reg.access_token,
      registrationCode: reg.registration_code,
      status: reg.status,
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Error lookup registration';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
