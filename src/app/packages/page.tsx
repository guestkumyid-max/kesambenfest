import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { dataService } from '@/lib/data-service';
import { formatRupiah } from '@/lib/utils';
import { Users, CheckCircle2, Ticket, ArrowLeft } from 'lucide-react';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function PackagesPage() {
  const event = await dataService.getEvent();
  const packages = await dataService.getPackages();

  return (
    <div className="flex flex-col min-h-screen bg-[#111220] text-[#e2e1f5]">
      <Navbar />

      <main className="flex-1 pt-28 pb-20 px-4 sm:px-6 lg:px-12 max-w-[1440px] mx-auto space-y-12 w-full font-body">
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#b0f032] hover:text-[#b6f638] transition-colors font-label-caps"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Beranda
          </Link>
          <div className="space-y-2">
            <span className="font-label-caps text-xs text-[#b0f032] uppercase tracking-widest font-bold block">
              OFFICIAL RACE CATEGORIES // 2026 EDITION
            </span>
            <h1 className="text-4xl sm:text-6xl font-black text-white font-heading uppercase tracking-tight">
              Pilihan Kategori & Paket Lari
            </h1>
            <p className="text-[#c7c5d3] text-sm sm:text-base max-w-2xl">
              Pilih paket yang sesuai untuk Anda atau tim Anda. Seluruh paket mencakup fasilitas resmi, medali finisher, dan pencatatan waktu RFID.
            </p>
          </div>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map(pkg => {
            const remaining = Math.max(0, pkg.quota - (pkg.registered_count || 0));
            const isSoldOut = remaining <= 0;

            return (
              <div
                key={pkg.id}
                className="bg-[#1d1e2d] border border-[#282938] hover:border-[#b0f032]/60 rounded-xl flex flex-col justify-between overflow-hidden group transition-all duration-300 hover:-translate-y-1 shadow-lg"
              >
                <div className="relative h-52 w-full bg-[#191a29]">
                  <img
                    src={pkg.thumbnail_url}
                    alt={pkg.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-[2px] bg-[#0c0d1b]/90 border border-[#282938] text-[11px] font-bold text-[#b0f032] uppercase flex items-center gap-1.5 font-label-caps">
                    <Users className="w-3.5 h-3.5" />
                    {pkg.participant_count === 1 ? '1 Peserta' : `${pkg.participant_count} Peserta`}
                  </div>
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-[2px] bg-[#0c0d1b]/90 border border-[#282938] text-[11px] font-bold text-[#bfc2ff] uppercase font-label-caps">
                    Min. {pkg.min_age} Thn
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold text-white font-heading uppercase group-hover:text-[#b0f032] transition-colors">
                      {pkg.name}
                    </h3>
                    <p className="text-xs text-[#c7c5d3] leading-relaxed line-clamp-3">{pkg.description}</p>
                    <div className="pt-2 pb-1 border-y border-[#282938]">
                      <div className="text-[10px] text-[#918f9c] uppercase font-label-caps">Harga Tiket</div>
                      <div className="text-3xl font-black text-[#b0f032] font-heading">
                        {formatRupiah(pkg.price)}
                      </div>
                    </div>
                    <div className="space-y-1.5 pt-2">
                      <div className="text-[10px] font-bold uppercase text-[#918f9c] font-label-caps">Fasilitas Termasuk:</div>
                      {(pkg.facilities || []).slice(0, 5).map((fac, i) => (
                        <div key={i} className="text-xs text-[#c7c5d3] flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#b0f032] shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{fac}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#282938] space-y-3">
                    <div className="flex justify-between text-xs text-[#918f9c]">
                      <span>Sisa Kuota:</span>
                      <span className="text-[#b0f032] font-mono font-bold">{remaining} Tiket</span>
                    </div>
                    {isSoldOut ? (
                      <button
                        disabled
                        className="w-full py-3 bg-[#191a29] text-[#918f9c] font-bold text-xs uppercase tracking-wider rounded-[2px] cursor-not-allowed"
                      >
                        Tiket Habis
                      </button>
                    ) : (
                      <Link
                        href={`/register/${pkg.id}`}
                        className="w-full py-3 bg-[#b0f032] hover:bg-[#b6f638] text-[#233600] font-heading font-black text-sm uppercase tracking-wider rounded-[2px] text-center flex items-center justify-center gap-1.5 transition-all shadow-[0_4px_16px_rgba(176,240,50,0.25)]"
                      >
                        <Ticket className="w-4 h-4 stroke-[2.5]" />
                        Daftar Paket Ini
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}
