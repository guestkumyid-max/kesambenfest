import { NextResponse } from 'next/server';
import { clearAdminSessionCookie } from '@/lib/auth';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function POST() {
  try {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      try {
        await supabase.auth.signOut();
      } catch (err) {
        console.warn('Supabase sign-out warning:', err);
      }
    }

    const res = NextResponse.json({
      success: true,
      message: 'Sesi admin berhasil diakhiri.',
      redirectUrl: '/admin/login',
    });

    clearAdminSessionCookie(res);
    return res;
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error logging out';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
