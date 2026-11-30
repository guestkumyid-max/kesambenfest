'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Search, Ticket, ArrowLeft, Loader2, AlertCircle, Mail } from 'lucide-react';
import { startNavigationProgress } from '@/components/navigation-progress-bar';

interface RegistrationStatusClientProps {
  initialCode?: string;
  initialError?: string;
}

export function RegistrationStatusClient({
  initialCode = '',
  initialError = '',
}: RegistrationStatusClientProps) {
  const router = useRouter();
  const [code, setCode] = useState(initialCode);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(initialError);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;

    setLoading(true);
    setError('');

    try {
      const res = await fetch(`/api/registration/lookup?code=${encodeURIComponent(code.trim())}`);
      const data = await res.json();

      if (!res.ok || !data.success || !data.accessToken) {
        setError(data.error || 'Pendaftaran tidak ditemukan. Pastikan kode registrasi sudah benar.');
        setLoading(false);
        return;
      }

      startNavigationProgress();
      if (data.status === 'PENDING_PAYMENT' || data.status === 'REJECTED') {
        router.push(`/payment/${data.accessToken}`);
      } else {
        router.push(`/registration/${data.accessToken}`);
      }
    } catch {
      setError('Terjadi kendala saat mencari pendaftaran. Silakan coba lagi.');
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#111220] text-[#e2e1f5]">
      <Navbar />

      <main className="flex-1 pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-xl mx-auto space-y-8 w-full font-body">
        <div className="space-y-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#b0f032] hover:text-[#b6f638] transition-colors font-label-caps"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Beranda
          </Link>
          <span className="font-label-caps text-[10px] text-[#b0f032] uppercase tracking-widest font-bold block mb-1">
            RUNNER LOOKUP PORTAL // KESAMBEN FEST 2026
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white font-heading uppercase tracking-tight">
            Cek Status Pendaftaran Tiket
          </h1>
          <p className="text-xs sm:text-sm text-[#c7c5d3] leading-relaxed">
            Masukkan Kode Pendaftaran (contoh: <code className="text-[#b0f032]">REG-2026-0005</code>) untuk memeriksa status pembayaran, verifikasi panitia, atau melihat e-ticket pendaftaran Anda. Nomor registrasi sudah dikirimkan ke email masing-masing peserta.
          </p>
          <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#191a29] border border-[#282938] text-xs text-[#c7c5d3]">
            <Mail className="w-4 h-4 text-[#b0f032] shrink-0 mt-0.5" />
            <span>
              <strong className="text-white">Info:</strong> Nomor registrasi telah dikirimkan ke <strong className="text-[#b0f032]">email masing-masing</strong> saat pendaftaran. Silakan periksa folder <em>Inbox</em> atau <em>Spam</em> email Anda jika belum menemukannya.
            </span>
          </div>
        </div>

        <form onSubmit={handleSearch} className="form-section-container space-y-5">
          <div>
            <label className="block text-xs font-bold text-white uppercase font-label-caps mb-2">
              Kode Pendaftaran:
            </label>
            <div className="relative">
              <input
                type="text"
                required
                value={code}
                onChange={e => setCode(e.target.value.toUpperCase())}
                placeholder="REG-2026-0005"
                className="form-input-field uppercase font-mono tracking-wider pl-10 text-white placeholder:text-[#918f9c]"
              />
              <Search className="w-4 h-4 text-[#918f9c] absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-[2px] bg-[#FF2D78]/10 border border-[#FF2D78]/30 text-[#FF2D78] text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !code.trim()}
            className="w-full py-4 bg-[#b0f032] hover:bg-[#b6f638] text-[#233600] font-heading font-black text-base uppercase tracking-wider rounded-[2px] shadow-[0_4px_20px_rgba(176,240,50,0.3)] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Mencari Pendaftaran...
              </>
            ) : (
              <>
                <Ticket className="w-4 h-4 stroke-[2.5]" />
                TRACK REGISTRATION STATUS →
              </>
            )}
          </button>
        </form>
      </main>

      <Footer />
    </div>
  );
}

