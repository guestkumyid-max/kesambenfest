import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#111220] flex flex-col font-body">
      <Navbar />
      <main className="flex-1 pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8 w-full">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#b0f032] hover:text-[#b6f638]"
        >
          <ArrowLeft className="w-4 h-4" />
          KEMBALI KE BERANDA
        </Link>
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#b0f032]/10 border border-[#b0f032]/30 text-[#b0f032] text-xs font-mono font-bold tracking-widest uppercase">
            <ShieldCheck className="w-3.5 h-3.5" />
            ATHLETE DATA PROTECTION PROTOCOL
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white font-heading uppercase tracking-tight">
            KEBIJAKAN PRIVASI PESERTA
          </h1>
          <p className="text-xs sm:text-sm text-[#c7c5d3]">
            Perlindungan Data Pribadi Atlet & Peserta PACEON Marathon Series 2026.
          </p>
        </div>

        <div className="p-6 sm:p-8 rounded-xl bg-[#1d1e2d] border border-[#282938] space-y-6 text-sm text-[#c7c5d3] leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-bold text-white uppercase tracking-wide flex items-center gap-2 font-heading">
              <Lock className="w-4 h-4 text-[#b0f032]" />
              1. PENGUMPULAN DATA PRIBADI
            </h2>
            <p>
              Kami mengumpulkan data nama lengkap, nomor identitas (NIK/Passport), tanggal lahir, kontak darurat, golongan darah, dan ukuran jersey atlet semata-mata untuk keperluan operasional perlombaan, asuransi pelari, pencatatan timing chip RFID, dan penanganan medis darurat.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-white uppercase tracking-wide flex items-center gap-2 font-heading">
              <Lock className="w-4 h-4 text-[#b0f032]" />
              2. KEAMANAN PENYIMPANAN DATA
            </h2>
            <p>
              Seluruh data peserta disimpan menggunakan enkripsi database berstandar keamanan tinggi dan Row Level Security (RLS). Bukti pembayaran transfer disimpan dalam bucket penyimpanan private yang hanya dapat diakses oleh Race Control & Committee yang terverifikasi.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-white uppercase tracking-wide flex items-center gap-2 font-heading">
              <Lock className="w-4 h-4 text-[#b0f032]" />
              3. HASIL PERLOMBAAN & TELEMETRI PUBLIK
            </h2>
            <p>
              Dengan mendaftar, peserta menyetujui bahwa nama, nomor BIB, kategori lomba, dan catatan waktu resmi (official chip & gun time) akan dipublikasikan pada papan peringkat live leaderboard PACEON resmi.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
