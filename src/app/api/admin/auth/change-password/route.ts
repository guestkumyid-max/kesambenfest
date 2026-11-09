import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession, createAdminToken, setAdminSessionCookie } from '@/lib/auth';
import { createAdminClient } from '@/lib/supabase/admin';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function POST(req: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized: Sesi Anda telah berakhir, silakan login ulang.' },
        { status: 401 }
      );
    }

    const body = await req.json();
    const currentPassword = body.currentPassword || '';
    const newPassword = body.newPassword || '';

    if (!currentPassword || !newPassword) {
      return NextResponse.json(
        { success: false, error: 'Kata sandi lama dan kata sandi baru wajib diisi.' },
        { status: 400 }
      );
    }

    if (newPassword.length < 8) {
      return NextResponse.json(
        { success: false, error: 'Kata sandi baru minimal harus 8 karakter demi keamanan.' },
        { status: 400 }
      );
    }

    // Verify current password with Supabase
    let verified = false;
    let userId: string | null = null;

    try {
      const supabase = await createServerSupabaseClient();
      if (supabase) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: session.email,
          password: currentPassword,
        });
        if (!error && data?.user) {
          verified = true;
          userId = data.user.id;
        }
      }
    } catch {
      // fallback check
    }

    if (!verified) {
      const envPassword = process.env.ADMIN_PASSWORD || 'admin123';
      if (currentPassword === envPassword) {
        verified = true;
      }
    }

    if (!verified) {
      return NextResponse.json(
        { success: false, error: 'Kata sandi saat ini (lama) yang Anda masukkan salah.' },
        { status: 400 }
      );
    }

    // Update password in Supabase Auth
    const admin = createAdminClient();
    if (admin) {
      if (!userId) {
        const { data: users } = await admin.auth.admin.listUsers();
        const found = users?.users?.find(u => u.email?.toLowerCase() === session.email.toLowerCase());
        if (found) userId = found.id;
      }

      if (userId) {
        const { error: updateErr } = await admin.auth.admin.updateUserById(userId, {
          password: newPassword,
        });
        if (updateErr) {
          return NextResponse.json(
            { success: false, error: `Gagal memperbarui kata sandi di database: ${updateErr.message}` },
            { status: 500 }
          );
        }
      } else {
        // If user wasn't registered in Supabase auth yet, create them now with the new password
        await admin.auth.admin.createUser({
          email: session.email,
          password: newPassword,
          email_confirm: true,
          user_metadata: { role: session.role },
        });
      }
    }

    // Issue refreshed session cookie
    const token = await createAdminToken({ email: session.email, role: session.role });
    const res = NextResponse.json({
      success: true,
      message: 'Kata sandi admin berhasil diperbarui dengan aman!',
    });
    setAdminSessionCookie(res, token);
    return res;
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Terjadi kesalahan sistem saat memperbarui kata sandi.';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
