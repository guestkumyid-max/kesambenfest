'use client';

import { useState, useEffect, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Search,
  Download,
  Filter,
  Eye,
  CheckCircle2,
  Clock,
  ShieldAlert,
  XCircle,
  FileSpreadsheet,
  ExternalLink,
  ImageIcon,
  RefreshCw,
} from 'lucide-react';
import { Registration, RegistrationStatus, TicketPackage } from '@/lib/types';
import { formatRupiah, formatDateIndo } from '@/lib/utils';

interface RegistrationsClientProps {
  initialRegistrations: Registration[];
  packages: TicketPackage[];
  initialStatusFilter?: string;
}

export function RegistrationsClient({
  initialRegistrations,
  packages,
  initialStatusFilter = '',
}: RegistrationsClientProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>(initialStatusFilter);
  const [packageFilter, setPackageFilter] = useState<string>('');
  const [proofFilter, setProofFilter] = useState<string>('');

  const handleRefresh = () => {
    startTransition(() => {
      router.refresh();
    });
  };

  // Realtime live sync on focus, visibility change, and periodic poll
  useEffect(() => {
    const onSync = () => {
      startTransition(() => {
        router.refresh();
      });
    };

    window.addEventListener('focus', onSync);
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        onSync();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    const interval = setInterval(onSync, 12000);

    return () => {
      window.removeEventListener('focus', onSync);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      clearInterval(interval);
    };
  }, [router]);

  // Filtering directly from props
  const filtered = initialRegistrations.filter(reg => {
    if (statusFilter && reg.status !== statusFilter) return false;
    if (packageFilter && reg.package_id !== packageFilter) return false;
    if (proofFilter) {
      const hasProof = Boolean(reg.payments?.[0]?.proof_url || reg.payments?.[0]?.proof_path);
      if (proofFilter === 'UPLOADED' && !hasProof) return false;
      if (proofFilter === 'NOT_UPLOADED' && hasProof) return false;
    }
    if (search.trim()) {
      const q = search.toLowerCase().trim();
      const matchCode = reg.registration_code.toLowerCase().includes(q);
      const matchPic = reg.pic_name.toLowerCase().includes(q);
      const matchEmail = reg.pic_email.toLowerCase().includes(q);
      const matchParticipant = (reg.participants || []).some(
        p =>
          p.full_name.toLowerCase().includes(q) ||
          p.bib_number.toLowerCase().includes(q) ||
          p.username.toLowerCase().includes(q)
      );
      if (!matchCode && !matchPic && !matchEmail && !matchParticipant) return false;
    }
    return true;
  });

  // Export to CSV
  const handleExportCSV = () => {
    const headers = [
      'ID Registrasi',
      'Nama PIC',
      'Email PIC',
      'WhatsApp PIC',
      'Paket',
      'Jumlah Peserta',
      'Total Pembayaran',
      'Bukti Transfer',
      'Status Pembayaran',
      'Tanggal Daftar',
    ];

    const rows = filtered.map(r => {
      const hasProof = Boolean(r.payments?.[0]?.proof_url || r.payments?.[0]?.proof_path);
      return [
        `"${r.registration_code}"`,
        `"${r.pic_name}"`,
        `"${r.pic_email}"`,
        `"${r.pic_whatsapp}"`,
        `"${r.package?.name || ''}"`,
        r.participants?.length || 1,
        r.total_amount,
        `"${hasProof ? 'Sudah Kirim' : 'Belum Kirim'}"`,
        `"${r.status}"`,
        `"${r.created_at}"`,
      ];
    });

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Pendaftaran_KesambenFest_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Search & Filter Toolbar */}
      <div className="form-section-container flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Cari kode registrasi, nama PIC, peserta, atau BIB..."
            className="form-input-field pl-10"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="form-input-field !w-auto text-xs"
          >
            <option value="">Semua Status</option>
            <option value="WAITING_VERIFICATION">Menunggu Verifikasi</option>
            <option value="APPROVED">Disetujui (Lunas)</option>
            <option value="PENDING_PAYMENT">Menunggu Pembayaran</option>
            <option value="REJECTED">Ditolak</option>
            <option value="EXPIRED">Kedaluwarsa</option>
            <option value="CANCELLED">Dibatalkan / Refund</option>
          </select>

          {/* Package Filter */}
          <select
            value={packageFilter}
            onChange={e => setPackageFilter(e.target.value)}
            className="form-input-field !w-auto text-xs"
          >
            <option value="">Semua Kategori</option>
            {packages.map(p => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          {/* Proof Upload Filter */}
          <select
            value={proofFilter}
            onChange={e => setProofFilter(e.target.value)}
            className="form-input-field !w-auto text-xs"
          >
            <option value="">Semua Bukti Transfer</option>
            <option value="UPLOADED">Sudah Kirim Bukti</option>
            <option value="NOT_UPLOADED">Belum Kirim Bukti</option>
          </select>

          {/* Refresh Button */}
          <button
            type="button"
            onClick={handleRefresh}
            disabled={isPending}
            className="px-3.5 py-2.5 rounded-[2px] bg-[#111220] border border-[#282938] hover:border-[#b0f032] text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2 transition-colors shrink-0 font-label-caps disabled:opacity-60 cursor-pointer"
            title="Sinkronkan data pendaftaran realtime"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[#b0f032] ${isPending ? 'animate-spin' : ''}`} />
            <span>{isPending ? 'Memuat...' : 'Refresh'}</span>
          </button>

          {/* Export CSV Button */}
          <button
            type="button"
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-[2px] bg-[#1d1e2d] border border-[#282938] hover:border-[#b0f032] text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2 transition-colors shrink-0"
          >
            <Download className="w-4 h-4 text-[#b0f032]" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Registrations Data Table */}
      <div className="bg-[#1d1e2d] border border-[#282938] rounded-xl overflow-hidden p-0 shadow-lg">
        <div className="sm:hidden px-4 py-2 bg-[#141522] border-b border-[#282938] text-[11px] text-[#918f9c]">
          ↔ Geser tabel secara horizontal untuk melihat semua data
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#c7c5d3] min-w-[950px]">
            <thead className="bg-[#111220] text-[#918f9c] uppercase font-label-caps text-[10px] tracking-wider border-b border-[#282938]">
              <tr>
                <th className="py-3.5 px-4">ID Registrasi</th>
                <th className="py-3.5 px-4">Nama PIC</th>
                <th className="py-3.5 px-4">Kontak PIC</th>
                <th className="py-3.5 px-4">Paket Lari</th>
                <th className="py-3.5 px-4 text-center">Peserta</th>
                <th className="py-3.5 px-4">Total Biaya</th>
                <th className="py-3.5 px-4">Tanggal</th>
                <th className="py-3.5 px-4">Bukti Transfer</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#282938]/60">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={10} className="py-12 text-center text-[#918f9c]">
                    Tidak ada data pendaftaran yang sesuai dengan filter pencarian.
                  </td>
                </tr>
              ) : (
                filtered.map(reg => {
                  const payment = reg.payments?.[0];
                  const hasProof = Boolean(payment?.proof_url || payment?.proof_path);

                  return (
                    <tr key={reg.id} className="hover:bg-[#282938]/40 transition-colors">
                      <td className="py-3.5 px-4 font-mono font-bold text-[#b0f032]">
                        {reg.registration_code}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-white">
                        {reg.pic_name}
                        {reg.voucher_code && (
                          <span className="block text-[10px] text-[#b0f032] font-mono">
                            Voucher: {reg.voucher_code}
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-[#918f9c]">
                        <div className="text-white">{reg.pic_email}</div>
                        <div className="text-[11px] text-[#918f9c]">{reg.pic_whatsapp}</div>
                      </td>
                      <td className="py-3.5 px-4 font-bold text-white uppercase font-heading text-sm">
                        {reg.package?.name || '-'}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span className="px-2 py-0.5 rounded-[2px] bg-[#111220] border border-[#282938] text-white font-bold font-mono">
                          {reg.participants?.length || 1}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-bold text-[#b0f032] font-heading text-base">
                        {formatRupiah(reg.total_amount)}
                      </td>
                      <td className="py-3.5 px-4 text-[#918f9c]">
                        {formatDateIndo(reg.created_at)}
                      </td>
                      <td className="py-3.5 px-4">
                        {payment?.proof_url ? (
                          <a
                            href={payment.proof_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-label-caps font-bold uppercase hover:bg-emerald-500/20 transition-colors"
                            title="Klik untuk membuka bukti transfer di tab baru"
                          >
                            <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                            <span>Sudah Kirim</span>
                            <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-slate-500/10 text-slate-400 border border-slate-500/25 text-[10px] font-label-caps font-bold uppercase">
                            <Clock className="w-3 h-3 text-slate-400 shrink-0" />
                            <span>Belum Kirim</span>
                          </span>
                        )}
                      </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-[2px] font-label-caps text-[10px] font-bold uppercase tracking-wider ${
                          reg.status === 'APPROVED'
                            ? 'bg-[#b0f032]/10 text-[#b0f032] border border-[#b0f032]/30'
                            : reg.status === 'WAITING_VERIFICATION'
                            ? 'bg-[#bfc2ff]/10 text-[#bfc2ff] border border-[#bfc2ff]/30'
                            : reg.status === 'REJECTED'
                            ? 'bg-[#FF2D78]/10 text-[#FF2D78] border border-[#FF2D78]/30'
                            : reg.status === 'EXPIRED'
                            ? 'bg-red-500/10 text-red-400 border border-red-500/30'
                            : reg.status === 'CANCELLED'
                            ? 'bg-slate-500/20 text-slate-400 border border-slate-500/30'
                            : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                        }`}
                      >
                        {reg.status === 'CANCELLED' ? 'DIBATALKAN' : reg.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <Link
                        href={`/admin/registrations/${reg.id}`}
                        className="px-3 py-1.5 rounded-[2px] bg-[#111220] hover:bg-[#b0f032] text-white hover:text-[#233600] border border-[#282938] font-bold uppercase tracking-wider text-xs transition-colors inline-flex items-center gap-1.5 font-label-caps"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Detail
                      </Link>
                    </td>
                  </tr>
                );
              })
            )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
