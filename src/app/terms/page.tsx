import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { ArrowLeft, Shield, AlertTriangle, Calendar, Clock, MapPin, Users, Ticket, HeartPulse, Sparkles } from 'lucide-react';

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
            OFFICIAL RACE RULEBOOK // RUN ON SUNDAY 5K
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white font-heading uppercase tracking-tight">
            Regulasi & Syarat Ketentuan Perlombaan
          </h1>
          <p className="text-xs sm:text-sm text-[#c7c5d3] leading-relaxed">
            Peraturan resmi <strong>Run On Sunday 5K — Kesamben Fest 2026</strong> yang diselenggarakan oleh <strong>Karang Taruna Kecamatan Kesamben, Kabupaten Blitar</strong>. Seluruh peserta terdaftar dianggap telah membaca, memahami, dan menyetujui seluruh regulasi berikut.
          </p>
        </div>

        {/* Highlight Banner */}
        <div className="bg-[#0c0d1b] border border-[#b0f032]/40 rounded-xl p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-2 text-[#b0f032] font-heading uppercase text-sm sm:text-base font-bold">
            <Sparkles className="w-5 h-5 shrink-0" />
            <span>Tentang Kesamben Fest — Run On Sunday</span>
          </div>
          <p className="text-xs sm:text-sm text-[#e2e1f5] leading-relaxed">
            <strong>Run on Sunday</strong> adalah event lari kali kedua yang dipersembahkan untuk seluruh penggiat olahraga yang diperuntukkan untuk <strong>umum, pemuda, keluarga, dan seluruh komunitas lari</strong> di Kecamatan Kesamben dan Blitar Raya.
          </p>
        </div>

        <div className="bg-[#1d1e2d] border border-[#282938] rounded-xl p-6 sm:p-8 space-y-8 text-xs sm:text-sm text-[#c7c5d3] leading-relaxed shadow-xl">
          {/* Section 1 */}
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-white uppercase tracking-wide flex items-center gap-2 font-heading">
              <Calendar className="w-4 h-4 text-[#b0f032]" />
              1. Format & Waktu Perlombaan (Race Day)
            </h2>
            <ul className="list-disc list-inside space-y-1.5 pl-2">
              <li><strong>Hari & Tanggal:</strong> Minggu, 20 Desember 2026.</li>
              <li><strong>Titik Start & Finish:</strong> SMK Pemuda 3 Kesamben, Kec. Kesamben, Kab. Blitar.</li>
              <li><strong>Waktu Start (Gun Time):</strong> 05:30 WIB.</li>
              <li><strong>Kehadiran:</strong> Seluruh peserta <strong>wajib datang 30 menit sebelum race dimulai</strong> (paling lambat pukul 05:00 WIB) untuk registrasi ulang dan pemanasan.</li>
              <li><strong>Aktivitas:</strong> Fun Run 5K.</li>
              <li><strong>Cut Off Time (COT):</strong> <strong>Tidak ada batas COT (Cut Off Time)</strong>. Seluruh peserta dipersilakan menikmati rute lari santai dengan nyaman dan aman.</li>
            </ul>
          </section>

          {/* Section 2 */}
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-white uppercase tracking-wide flex items-center gap-2 font-heading">
              <Users className="w-4 h-4 text-[#b0f032]" />
              2. Ketentuan Peserta
            </h2>
            <ul className="list-disc list-inside space-y-1.5 pl-2">
              <li><strong>Batasan Usia:</strong> <strong>Tidak ada batas usia</strong>. Terbuka untuk umum, anak-anak, remaja, pemuda, keluarga, lansia, dan seluruh komunitas lari.</li>
              <li><strong>Data Peserta:</strong> Pendaftaran mencantumkan nama lengkap, nomor WhatsApp, email aktif, dan kontak darurat yang dapat dihubungi.</li>
              <li><strong>Kesehatan Fisik:</strong> Peserta menyatakan dalam kondisi fisik yang sehat dan siap mengikuti aktivitas jalan/lari santai 5K.</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-white uppercase tracking-wide flex items-center gap-2 font-heading">
              <Ticket className="w-4 h-4 text-[#b0f032]" />
              3. Ketentuan Tiket, Pendaftaran & Pengambilan Nomor BIB
            </h2>

            <div className="bg-[#0c0d1b] border-l-4 border-amber-400 p-3 sm:p-4 rounded-r-lg text-xs sm:text-sm text-[#e2e1f5]">
              <strong className="text-amber-400 font-bold uppercase tracking-wider block mb-1">
                PENTING: Kebijakan Non-Refundable (Tidak Dapat Di-refund)
              </strong>
              Tiket atau biaya pendaftaran yang sudah dibeli dan dibayarkan bersifat final serta <strong>TIDAK DAPAT DI-REFUND (tidak dapat dibatalkan atau dikembalikan uangnya)</strong> dengan alasan apa pun, termasuk apabila peserta berhalangan hadir pada hari pelaksanaan perlombaan.
            </div>

            <ul className="list-disc list-inside space-y-1.5 pl-2">
              <li>
                <strong>Kebijakan Pembelian Tiket:</strong> Seluruh transaksi pembelian tiket bersifat final dan mengikat. Tiket yang telah berhasil dibeli tidak dapat ditukar atau diuangkan kembali (non-refundable).
              </li>
              <li><strong>Jadwal Pengambilan BIB:</strong> Dilayani pada <strong>tanggal 16 - 17 Desember 2026</strong>.</li>
              <li><strong>Lokasi Pengambilan:</strong> Bertempat di <strong>Samadya Coffee Kesamben</strong>.</li>
              <li><strong>Syarat Pengambilan:</strong> Membawa bukti nomor registrasi resmi (e-ticket / barcode pendaftaran).</li>
              <li><strong>Perwakilan:</strong> Pengambilan nomor BIB <strong>dapat diwakilkan</strong> dengan membawa bukti nomor registrasi peserta yang diwakilkan.</li>
              <li><strong>Batas Pelayanan:</strong> Pengambilan nomor BIB hanya dilayani pada tempat, tanggal, dan jam operasional yang telah ditentukan oleh panitia.</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-white uppercase tracking-wide flex items-center gap-2 font-heading">
              <Shield className="w-4 h-4 text-[#b0f032]" />
              4. Kewajiban Nomor BIB & Hak Eliminasi
            </h2>
            <ul className="list-disc list-inside space-y-1.5 pl-2">
              <li>Nomor BIB resmi wajib disematkan pada pakaian bagian depan peserta selama race berlangsung.</li>
              <li><strong>Eliminasi Peserta:</strong> Panitia berhak mengeliminasi peserta yang berada di lintasan tanpa menggunakan nomor BIB resmi ketika race berlangsung.</li>
              <li>Nomor BIB tidak boleh diperjualbelikan atau dipindahtangankan tanpa konfirmasi resmi ke panitia.</li>
            </ul>
          </section>

          {/* Section 5 */}
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-white uppercase tracking-wide flex items-center gap-2 font-heading text-rose-400">
              <AlertTriangle className="w-4 h-4 text-[#FF2D78]" />
              5. Larangan Keras, Ketertiban & Ganti Rugi
            </h2>
            <ul className="list-disc list-inside space-y-1.5 pl-2">
              <li><strong>Larangan Alkohol & Narkoba:</strong> Dilarang keras membawa atau mengonsumsi minuman beralkohol, miras, narkotika, serta obat-obatan terlarang.</li>
              <li><strong>Toleransi Nol Diskriminasi:</strong> <em>No space for rasisme, ujaran kebencian, isu SARA, dan LGBT</em>.</li>
              <li><strong>Ganti Rugi Kerusuhan:</strong> Peserta atau oknum yang melakukan kerusuhan di lokasi acara atau radius <strong>kurang dari 5 km dari lokasi</strong> wajib mengganti seluruh biaya kerugian yang ditimbulkan secara penuh (100%).</li>
              <li>Peserta wajib menjaga kebersihan dan tidak membuang sampah sembarangan di sepanjang rute 5K.</li>
            </ul>
          </section>

          {/* Section 6 */}
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-white uppercase tracking-wide flex items-center gap-2 font-heading">
              <Shield className="w-4 h-4 text-[#b0f032]" />
              6. Barang Pribadi & Tanggung Jawab
            </h2>
            <p>
              Untuk segala kehilangan, kerusakan, atau tertukarnya barang pribadi peserta, <strong>100% adalah tanggung jawab peserta masing-masing</strong>. Panitia mengimbau seluruh peserta tidak membawa barang berharga berlebih ke area race.
            </p>
          </section>

          {/* Section 7 */}
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-white uppercase tracking-wide flex items-center gap-2 font-heading">
              <Users className="w-4 h-4 text-[#b0f032]" />
              7. Hak Dokumentasi & Publikasi Media
            </h2>
            <p>
              Peserta menyetujui seluruh dokumen baik foto maupun video peserta yang diambil oleh tim official Kesamben Fest selama kegiatan berlangsung akan dipublikasikan di akun media sosial dan kanal promosi official Kesamben Fest tanpa kompensasi komersial.
            </p>
          </section>

          {/* Section 8 */}
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-white uppercase tracking-wide flex items-center gap-2 font-heading">
              <HeartPulse className="w-4 h-4 text-[#b0f032]" />
              8. Fasilitas Resmi & Paket Peserta
            </h2>
            <ul className="list-disc list-inside space-y-1.5 pl-2">
              <li><strong>Official Medic:</strong> Tim medis profesional dan unit ambulans siaga di venue start/finish dan titik lintasan.</li>
              <li><strong>Free Fast Cleaning Shoes:</strong> Layanan cuci dan pembersihan sepatu cepat gratis dari panitia khusus untuk peserta di venue finish.</li>
              <li><strong>Medali Finisher 3D:</strong> Diberikan kepada pelari yang berhasil menyelesaikan rute 5K.</li>
              <li><strong>Nomor BIB Resmi & Kupon Doorprize:</strong> Mendapatkan nomor BIB fisik dan kesempatan memenangkan doorprize.</li>
              <li><strong>Refreshment:</strong> Air mineral dingin dan minuman isotonik hidrasi di pos lintasan dan garis finish.</li>
            </ul>
          </section>

          {/* Section 9 */}
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-white uppercase tracking-wide flex items-center gap-2 font-heading">
              <Shield className="w-4 h-4 text-[#b0f032]" />
              9. Kontak Person (CP) & Konfirmasi Pembayaran
            </h2>
            <p>
              Untuk pertanyaan, konfirmasi bukti pembayaran, atau kendala pendaftaran, silakan hubungi Contact Person (CP) resmi panitia Kesamben Fest melalui WhatsApp di{' '}
              <a
                href="https://wa.me/6285152043694"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#b0f032] font-bold font-mono underline hover:text-[#b6f638]"
              >
                +62 851-5204-3694
              </a>.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
