import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { ArrowLeft, Shield } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#111220] text-[#e2e1f5]">
      <Navbar />
      <main className="flex-1 pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8 w-full font-body">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#b0f032] hover:text-[#b6f638] font-label-caps"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Beranda
        </Link>
        <div className="space-y-2">
          <span className="font-label-caps text-[10px] text-[#b0f032] uppercase tracking-widest font-bold block mb-1">
            OFFICIAL RACE RULEBOOK // 2026 EDITION
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white font-heading uppercase tracking-tight">
            Syarat & Ketentuan Perlombaan
          </h1>
          <p className="text-xs sm:text-sm text-[#c7c5d3]">
            Regulasi Resmi Kesamben Fest — Run On Sunday 5K (Karang Taruna Kec. Kesamben, Kab. Blitar). Harap dibaca secara seksama sebelum mendaftar.
          </p>
        </div>

        <div className="bg-[#1d1e2d] border border-[#282938] rounded-xl p-6 sm:p-8 space-y-6 text-xs sm:text-sm text-[#c7c5d3] leading-relaxed shadow-xl">
          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-bold text-white uppercase tracking-wide flex items-center gap-2 font-heading">
              <Shield className="w-4 h-4 text-[#b0f032]" />
              1. Ketentuan Umum Peserta
            </h2>
            <p>
              1.1 Peserta wajib berbadan sehat secara medis dan menyadari risiko fisik dalam aktivitas lari jarak jauh.
            </p>
            <p>
              1.2 Kategori Single mewajibkan peserta berusia minimal 15 tahun pada hari perlombaan.
            </p>
            <p>
              1.3 Kategori Duo, Triple, dan Quarted terbuka bagi peserta dengan usia anak minimal 2 tahun yang didampingi orang tua/wali.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-bold text-white uppercase tracking-wide flex items-center gap-2 font-heading">
              <Shield className="w-4 h-4 text-[#b0f032]" />
              2. Pendaftaran & Nomor BIB
            </h2>
            <p>
              2.1 Nomor BIB (nomor dada) dialokasikan otomatis oleh sistem database resmi dan tidak dapat ditukar atau dipindahtangankan tanpa persetujuan panitia.
            </p>
            <p>
              2.2 Satu identitas resmi (KTP/Kartu Pelajar/Paspor) hanya dapat didaftarkan satu kali untuk event yang sama demi mencegah pendaftaran ganda.
            </p>
            <p>
              2.3 Biaya pendaftaran yang telah dibayarkan dan disetujui tidak dapat dibatalkan atau diminta kembali (non-refundable).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-bold text-white uppercase tracking-wide flex items-center gap-2 font-heading">
              <Shield className="w-4 h-4 text-[#b0f032]" />
              3. Pembayaran & Batas Waktu
            </h2>
            <p>
              3.1 Pembayaran dilakukan melalui transfer bank resmi yang tertera pada invoice sistem.
            </p>
            <p>
              3.2 Peserta wajib mengunggah bukti transfer sebelum batas waktu 24 jam berakhir. Pendaftaran yang melewati batas waktu otomatis kedaluwarsa (Expired) dan kuota dilepas kembali ke publik.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
