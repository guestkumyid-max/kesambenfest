'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Flame,
  Lock,
  Mail,
  Loader2,
  AlertCircle,
  ArrowLeft,
  ShieldCheck,
  Eye,
  EyeOff,
  ShieldAlert,
  CheckCircle2,
} from 'lucide-react';
import { startNavigationProgress } from '@/components/navigation-progress-bar';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const returnUrl = searchParams.get('returnUrl') || '/admin/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  const [isLockedOut, setIsLockedOut] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading || isSuccess || isLockedOut) return;

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        // Successful login
        setIsSuccess(true);
        startNavigationProgress();
        // Trigger router navigation and keep loading state visible
        router.push(returnUrl);
        router.refresh();
      } else {
        setError(data.error || 'Autentikasi gagal. Silakan periksa kembali email dan kata sandi Anda.');
        if (res.status === 429) {
          setIsLockedOut(true);
        }
        setLoading(false);
      }
    } catch {
      setError('Gagal menghubungi server autentikasi. Pastikan koneksi internet stabil.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#111220] flex flex-col items-center justify-center p-4 relative overflow-hidden text-[#e2e1f5]">
      {/* Background Speed Atmospheric Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#b0f032]/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute -bottom-20 right-1/4 w-[400px] h-[400px] bg-[#04045e]/50 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-md space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-[#b0f032] hover:text-[#b6f638] font-bold uppercase tracking-wider font-label-caps transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Website Publik
        </Link>

        {/* Card */}
        <div className="bg-[#1d1e2d] border border-[#282938] rounded-2xl p-8 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.6)] space-y-6 backdrop-blur-xl relative overflow-hidden">
          {/* Top Progress Loading Line */}
          {(loading || isSuccess) && (
            <div className="absolute top-0 left-0 right-0 h-1 bg-[#141522] overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#b0f032] via-[#d4ff6e] to-[#b0f032] w-full animate-pulse shadow-[0_0_8px_#b0f032]" />
            </div>
          )}

          <div className="text-center space-y-3 pb-5 border-b border-[#282938]">
            <div className="w-14 h-14 rounded-xl bg-[#b0f032] flex items-center justify-center text-[#233600] font-black mx-auto shadow-[0_0_24px_rgba(176,240,50,0.35)]">
              <Flame className="w-8 h-8 fill-current stroke-[2.5]" />
            </div>
            <div>
              <span className="font-label-caps text-[10px] text-[#b0f032] tracking-widest uppercase font-bold block mb-1">
                RACE CONTROL // PRO SERIES
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-white font-heading uppercase tracking-wider">
                Portal Panitia & Admin
              </h1>
              <p className="text-xs text-[#c7c5d3] mt-1.5">
                Masuk untuk mengelola pendaftaran, verifikasi pembayaran, nomor BIB, dan pengaturan event.
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 text-xs font-body">
            {error && (
              <div
                className={`p-3.5 rounded-lg border text-xs flex items-start gap-2.5 ${
                  isLockedOut
                    ? 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                    : 'bg-[#FF2D78]/10 border-[#FF2D78]/30 text-[#FF2D78]'
                }`}
              >
                {isLockedOut ? (
                  <ShieldAlert className="w-4 h-4 shrink-0 text-rose-400 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span className="leading-relaxed">{error}</span>
              </div>
            )}

            {isSuccess && (
              <div className="p-3.5 rounded-lg border border-[#b0f032]/40 bg-[#b0f032]/10 text-[#b0f032] flex items-center gap-2.5 text-xs font-semibold animate-pulse">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-[#b0f032]" />
                <span className="leading-relaxed">Login berhasil! Memuat dashboard panitia...</span>
              </div>
            )}

            <div>
              <label className="block font-bold text-white uppercase tracking-wider font-label-caps text-[11px] mb-1.5">
                Email Akun Panitia
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  disabled={loading || isSuccess || isLockedOut}
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="admin@kesambenfest.my.id"
                  className="w-full bg-[#141522] border border-[#282938] rounded-xl pl-10 pr-4 py-3 text-white placeholder:text-[#918f9c] text-xs focus:outline-none focus:border-[#b0f032] transition-colors disabled:opacity-50"
                />
                <Mail className="w-4 h-4 text-[#918f9c] absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div>
              <label className="block font-bold text-white uppercase tracking-wider font-label-caps text-[11px] mb-1.5">
                Kata Sandi
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  disabled={loading || isSuccess || isLockedOut}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#141522] border border-[#282938] rounded-xl pl-10 pr-11 py-3 text-white placeholder:text-[#918f9c] text-xs focus:outline-none focus:border-[#b0f032] transition-colors disabled:opacity-50"
                />
                <Lock className="w-4 h-4 text-[#918f9c] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <button
                  type="button"
                  tabIndex={-1}
                  disabled={loading || isSuccess}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors cursor-pointer disabled:opacity-50"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || isSuccess || isLockedOut}
              className="w-full py-3.5 bg-[#b0f032] hover:bg-[#b6f638] text-[#233600] font-black text-sm uppercase tracking-wider rounded-xl shadow-[0_4px_20px_rgba(176,240,50,0.3)] font-heading flex items-center justify-center gap-2 transition-all disabled:opacity-80 mt-2 cursor-pointer"
            >
              {isSuccess ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#233600]" />
                  MENGALIHKAN KE DASHBOARD...
                </>
              ) : loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#233600]" />
                  MENGAUTENTIKASI SESI...
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  MASUK KE DASHBOARD
                </>
              )}
            </button>
          </form>

          {/* Security Features Badge */}
          <div className="pt-4 border-t border-[#282938] space-y-2">
            <div className="flex items-center justify-center gap-2 text-[11px] text-[#b0f032] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Sistem Keamanan Admin Aktif</span>
            </div>
            <p className="text-[10px] text-slate-400 text-center leading-relaxed">
              Dilindungi enkripsi HMAC-SHA256, session cookie HttpOnly anti-XSS, dan sistem pencegah hacker (anti brute-force rate limiting).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#111220] flex items-center justify-center text-[#b0f032]">
          <Loader2 className="w-8 h-8 animate-spin" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
