import Link from 'next/link';
import { dataService } from '@/lib/data-service';
import { formatRupiah, formatDateIndo } from '@/lib/utils';
import {
  Users,
  ClipboardList,
  Clock,
  DollarSign,
  TrendingUp,
  Ticket,
  CheckCircle,
} from 'lucide-react';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function AdminDashboardPage() {
  const stats = await dataService.getAdminStats();
  const packages = await dataService.getAllPackagesAdmin();
  const recentRegistrations = await dataService.getAdminRegistrations();

  return (
    <div className="space-y-6 sm:space-y-8 max-w-7xl mx-auto">
      {/* Page Title & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="font-label-caps text-[10px] sm:text-xs text-[#b0f032] uppercase tracking-widest font-bold block mb-1">
            CONTROL CENTER // TELEMETRY
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white font-heading uppercase tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-xs sm:text-sm text-[#c7c5d3] mt-1 font-body">
            Pemantauan langsung pendaftar, pendapatan tiket, verifikasi pembayaran, dan sisa kuota event.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 shrink-0">
          <Link
            href="/admin/registrations"
            className="px-4 py-2.5 rounded-[2px] bg-[#1d1e2d] border border-[#282938] hover:border-[#b0f032] text-xs font-bold uppercase tracking-wider text-white text-center transition-colors"
          >
            Lihat Semua Pendaftaran
          </Link>
          <Link
            href="/admin/registrations?status=WAITING_VERIFICATION"
            className="px-4 py-2.5 rounded-[2px] bg-[#b0f032] hover:bg-[#b6f638] text-[#233600] font-heading font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-[0_4px_16px_rgba(176,240,50,0.25)]"
          >
            <Clock className="w-4 h-4 stroke-[2.5]" />
            <span>Verifikasi Pembayaran ({stats.waitingVerification})</span>
          </Link>
        </div>
      </div>

      {/* Quick Action Alert if Waiting Verification */}
      {stats.waitingVerification > 0 && (
        <div className="p-4 rounded-xl bg-[#04045e]/40 border border-[#bfc2ff]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            <div className="w-9 h-9 rounded-sm bg-[#b0f032] text-[#233600] flex items-center justify-center shrink-0 mt-0.5 sm:mt-0 shadow-[0_0_12px_rgba(176,240,50,0.3)]">
              <Clock className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="text-xs font-bold text-white uppercase font-heading tracking-wider">
                Perhatian Panitia // Bukti Transfer Baru
              </div>
              <p className="text-xs text-[#c7c5d3] mt-0.5">
                Terdapat <strong className="text-white">{stats.waitingVerification} pembayaran</strong> yang telah mengunggah bukti transfer dan menunggu verifikasi Anda.
              </p>
            </div>
          </div>
          <Link
            href="/admin/registrations?status=WAITING_VERIFICATION"
            className="px-4 py-2 rounded-[2px] bg-[#b0f032] hover:bg-[#b6f638] text-[#233600] font-heading font-black text-xs uppercase tracking-wider text-center shrink-0 transition-colors w-full sm:w-auto"
          >
            Periksa Sekarang →
          </Link>
        </div>
      )}

      {/* Primary KPI Metrics Cards (BARLOW CONDENSED STAT COUNTERS) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        {/* Total Revenue */}
        <div className="bg-[#1d1e2d] border border-[#282938] rounded-xl p-4 sm:p-5 relative overflow-hidden group hover:border-[#b0f032]/60 transition-all">
          <div className="flex items-center justify-between text-[#918f9c] mb-2 font-label-caps text-[11px] font-bold uppercase tracking-wider">
            <span>Total Pendapatan (Lunas)</span>
            <DollarSign className="w-4 h-4 text-[#b0f032] shrink-0" />
          </div>
          <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#b0f032] font-heading tracking-tight break-words">
            {formatRupiah(stats.totalRevenue)}
          </div>
          <div className="text-[11px] text-[#918f9c] mt-2 flex items-center gap-1">
            <TrendingUp className="w-3 h-3 text-[#b0f032] shrink-0" />
            <span>Berdasarkan pembayaran disetujui</span>
          </div>
        </div>

        {/* Total Registrations */}
        <div className="bg-[#1d1e2d] border border-[#282938] rounded-xl p-4 sm:p-5 relative overflow-hidden group hover:border-[#bfc2ff]/60 transition-all">
          <div className="flex items-center justify-between text-[#918f9c] mb-2 font-label-caps text-[11px] font-bold uppercase tracking-wider">
            <span>Total Pendaftar (PIC)</span>
            <ClipboardList className="w-4 h-4 text-[#bfc2ff] shrink-0" />
          </div>
          <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-white font-heading tracking-tight">
            {stats.totalRegistrations} Transaksi
          </div>
          <div className="text-[11px] text-[#918f9c] mt-2">
            Dari seluruh kategori paket aktif
          </div>
        </div>

        {/* Total Participants */}
        <div className="bg-[#1d1e2d] border border-[#282938] rounded-xl p-4 sm:p-5 relative overflow-hidden group hover:border-[#b0f032]/60 transition-all">
          <div className="flex items-center justify-between text-[#918f9c] mb-2 font-label-caps text-[11px] font-bold uppercase tracking-wider">
            <span>Total Peserta Lari</span>
            <Users className="w-4 h-4 text-[#b0f032] shrink-0" />
          </div>
          <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-white font-heading tracking-tight">
            {stats.totalParticipants} Pelari
          </div>
          <div className="text-[11px] text-[#918f9c] mt-2">
            Termasuk anggota Duo, Triple & Quarted
          </div>
        </div>

        {/* Remaining Quota */}
        <div className="bg-[#1d1e2d] border border-[#282938] rounded-xl p-4 sm:p-5 relative overflow-hidden group hover:border-amber-400/60 transition-all">
          <div className="flex items-center justify-between text-[#918f9c] mb-2 font-label-caps text-[11px] font-bold uppercase tracking-wider">
            <span>Sisa Kuota Event</span>
            <Ticket className="w-4 h-4 text-amber-400 shrink-0" />
          </div>
          <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-amber-400 font-heading tracking-tight">
            {stats.remainingQuota} / {stats.totalQuota}
          </div>
          <div className="text-[11px] text-[#918f9c] mt-2">
            {stats.usedQuota} tiket telah teralokasi
          </div>
        </div>
      </div>

      {/* Secondary Status Breakdown Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
        <div className="p-3.5 sm:p-4 rounded-xl bg-[#04045e]/30 border border-[#bfc2ff]/20">
          <div className="font-label-caps text-[10px] sm:text-[11px] font-bold text-[#bfc2ff] uppercase truncate">
            Menunggu Verifikasi
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white font-heading mt-1">
            {stats.waitingVerification}
          </div>
          <div className="text-[10px] text-[#c7c5d3] truncate">Bukti transfer terunggah</div>
        </div>

        <div className="p-3.5 sm:p-4 rounded-xl bg-[#b0f032]/10 border border-[#b0f032]/30">
          <div className="font-label-caps text-[10px] sm:text-[11px] font-bold text-[#b0f032] uppercase truncate">
            Disetujui (Approved)
          </div>
          <div className="text-2xl sm:text-3xl font-black text-[#b0f032] font-heading mt-1">
            {stats.approved}
          </div>
          <div className="text-[10px] text-[#c7c5d3] truncate">Tiket sah & BIB aktif</div>
        </div>

        <div className="p-3.5 sm:p-4 rounded-xl bg-[#FF2D78]/10 border border-[#FF2D78]/30">
          <div className="font-label-caps text-[10px] sm:text-[11px] font-bold text-[#FF2D78] uppercase truncate">
            Ditolak (Rejected)
          </div>
          <div className="text-2xl sm:text-3xl font-black text-[#FF2D78] font-heading mt-1">
            {stats.rejected}
          </div>
          <div className="text-[10px] text-[#c7c5d3] truncate">Menunggu revisi bukti</div>
        </div>

        <div className="p-3.5 sm:p-4 rounded-xl bg-[#1d1e2d] border border-[#282938]">
          <div className="font-label-caps text-[10px] sm:text-[11px] font-bold text-[#918f9c] uppercase truncate">
            Kedaluwarsa (Expired)
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white font-heading mt-1">
            {stats.expired}
          </div>
          <div className="text-[10px] text-[#918f9c] truncate">Melewati batas transfer</div>
        </div>
      </div>

      {/* Package Quota Progress & Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quota Progress by Category */}
        <div className="lg:col-span-2 bg-[#1d1e2d] border border-[#282938] rounded-xl p-4 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#282938] gap-2">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-heading">
              Okupansi Kuota Berdasarkan Kategori
            </h3>
            <Link
              href="/admin/packages"
              className="font-label-caps text-xs text-[#b0f032] hover:underline uppercase font-bold"
            >
              Kelola Paket →
            </Link>
          </div>

          <div className="space-y-4">
            {packages.map(pkg => {
              const used = pkg.registered_count || 0;
              const pct = Math.min(100, Math.round((used / pkg.quota) * 100));

              return (
                <div key={pkg.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-body gap-2">
                    <span className="font-bold text-white uppercase tracking-wider font-heading text-xs sm:text-sm truncate">
                      {pkg.name}
                    </span>
                    <span className="text-[#c7c5d3] shrink-0 font-mono text-[11px] sm:text-xs">
                      <strong className="text-white">{used}</strong> / {pkg.quota} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-[#111220] rounded-[2px] overflow-hidden">
                    <div
                      className={`h-full rounded-[2px] transition-all duration-500 ${
                        pct > 80 ? 'bg-amber-400' : 'bg-[#b0f032]'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Automation Telemetry Status */}
        <div className="bg-[#1d1e2d] border border-[#282938] rounded-xl p-4 sm:p-6 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider font-heading pb-3 border-b border-[#282938]">
            Status Otomasi Sistem
          </h3>
          <div className="space-y-2.5 sm:space-y-3 text-xs text-[#c7c5d3]">
            <div className="flex items-center justify-between p-2.5 rounded-[2px] bg-[#111220] border border-[#282938] gap-2">
              <span className="truncate">Alokasi BIB Otomatis:</span>
              <span className="text-[#b0f032] font-mono font-bold text-[11px] shrink-0">AKTIF (Atomic Seq)</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-[2px] bg-[#111220] border border-[#282938] gap-2">
              <span className="truncate">Username Otomatis:</span>
              <span className="text-[#b0f032] font-mono font-bold text-[11px] shrink-0">AKTIF (Unique)</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-[2px] bg-[#111220] border border-[#282938] gap-2">
              <span className="truncate">Auto Expired Cleanup:</span>
              <span className="text-[#b0f032] font-mono font-bold text-[11px] shrink-0">AKTIF (Realtime)</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-[2px] bg-[#111220] border border-[#282938] gap-2">
              <span className="truncate">Pengiriman Email Resend:</span>
              <span className="text-[#b0f032] font-mono font-bold text-[11px] shrink-0">TERHUBUNG</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Registrations Table */}
      <div className="bg-[#1d1e2d] border border-[#282938] rounded-xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#282938] gap-2">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-heading">
              Pendaftaran Terbaru Masuk
            </h3>
            <span className="text-[11px] text-[#918f9c] sm:hidden block mt-0.5">
              Geser tabel ke samping untuk melihat detail transaksi
            </span>
          </div>
          <Link
            href="/admin/registrations"
            className="font-label-caps text-xs text-[#b0f032] hover:underline uppercase font-bold shrink-0"
          >
            Lihat Semua ({recentRegistrations.length}) →
          </Link>
        </div>

        <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
          <table className="w-full text-left text-xs text-[#c7c5d3] min-w-[720px]">
            <thead className="bg-[#111220] text-[#918f9c] uppercase font-label-caps text-[10px] tracking-wider border-b border-[#282938]">
              <tr>
                <th className="py-3 px-3.5 sm:px-4">Kode</th>
                <th className="py-3 px-3.5 sm:px-4">Nama PIC</th>
                <th className="py-3 px-3.5 sm:px-4">Paket</th>
                <th className="py-3 px-3.5 sm:px-4">Peserta</th>
                <th className="py-3 px-3.5 sm:px-4">Total</th>
                <th className="py-3 px-3.5 sm:px-4">Waktu</th>
                <th className="py-3 px-3.5 sm:px-4">Status</th>
                <th className="py-3 px-3.5 sm:px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#282938]/60">
              {recentRegistrations.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-[#918f9c]">
                    Belum ada pendaftaran masuk.
                  </td>
                </tr>
              ) : (
                recentRegistrations.slice(0, 5).map(reg => (
                  <tr key={reg.id} className="hover:bg-[#282938]/40 transition-colors">
                    <td className="py-3 px-3.5 sm:px-4 font-mono font-bold text-[#b0f032]">
                      {reg.registration_code}
                    </td>
                    <td className="py-3 px-3.5 sm:px-4 font-semibold text-white">
                      {reg.pic_name}
                    </td>
                    <td className="py-3 px-3.5 sm:px-4">{reg.package?.name || '-'}</td>
                    <td className="py-3 px-3.5 sm:px-4">{reg.participants?.length || 1} Orang</td>
                    <td className="py-3 px-3.5 sm:px-4 font-semibold text-white">
                      {formatRupiah(reg.total_amount)}
                    </td>
                    <td className="py-3 px-3.5 sm:px-4 text-[#918f9c] whitespace-nowrap">
                      {formatDateIndo(reg.created_at)}
                    </td>
                    <td className="py-3 px-3.5 sm:px-4 whitespace-nowrap">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-[2px] font-label-caps text-[10px] font-bold uppercase tracking-wider ${
                          reg.status === 'APPROVED'
                            ? 'bg-[#b0f032]/10 text-[#b0f032] border border-[#b0f032]/30'
                            : reg.status === 'WAITING_VERIFICATION'
                            ? 'bg-[#bfc2ff]/10 text-[#bfc2ff] border border-[#bfc2ff]/30'
                            : reg.status === 'REJECTED'
                            ? 'bg-[#FF2D78]/10 text-[#FF2D78] border border-[#FF2D78]/30'
                            : reg.status === 'CANCELLED'
                            ? 'bg-slate-500/20 text-slate-400 border border-slate-500/30'
                            : reg.status === 'EXPIRED'
                            ? 'bg-red-500/10 text-red-400 border border-red-500/30'
                            : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                        }`}
                      >
                        {reg.status === 'CANCELLED' ? 'DIBATALKAN' : reg.status}
                      </span>
                    </td>
                    <td className="py-3 px-3.5 sm:px-4 text-right whitespace-nowrap">
                      <Link
                        href={`/admin/registrations/${reg.id}`}
                        className="px-2.5 py-1 rounded-[2px] bg-[#111220] border border-[#282938] hover:border-[#b0f032] text-white hover:text-[#b0f032] text-xs font-bold uppercase transition-colors"
                      >
                        Detail
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
