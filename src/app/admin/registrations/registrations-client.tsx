'use client';

import { useState } from 'react';
import Link from 'next/link';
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
  const [registrations, setRegistrations] = useState<Registration[]>(initialRegistrations);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>(initialStatusFilter);
  const [packageFilter, setPackageFilter] = useState<string>('');

  // Filtering
  const filtered = registrations.filter(reg => {
    if (statusFilter && reg.status !== statusFilter) return false;
    if (packageFilter && reg.package_id !== packageFilter) return false;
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
      'Status Pembayaran',
      'Tanggal Daftar',
    ];

    const rows = filtered.map(r => [
      `"${r.registration_code}"`,
      `"${r.pic_name}"`,
      `"${r.pic_email}"`,
      `"${r.pic_whatsapp}"`,
      `"${r.package?.name || ''}"`,
      r.participants?.length || 1,
      r.total_amount,
      `"${r.status}"`,
      `"${r.created_at}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Pendaftaran_NusantaraMarathon_${Date.now()}.csv`);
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
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#c7c5d3]">
            <thead className="bg-[#111220] text-[#918f9c] uppercase font-label-caps text-[10px] tracking-wider border-b border-[#282938]">
              <tr>
                <th className="py-3.5 px-4">ID Registrasi</th>
                <th className="py-3.5 px-4">Nama PIC</th>
                <th className="py-3.5 px-4">Kontak PIC</th>
                <th className="py-3.5 px-4">Paket Lari</th>
                <th className="py-3.5 px-4 text-center">Peserta</th>
                <th className="py-3.5 px-4">Total Biaya</th>
                <th className="py-3.5 px-4">Tanggal</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#282938]/60">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-[#918f9c]">
                    Tidak ada data pendaftaran yang sesuai dengan filter pencarian.
                  </td>
                </tr>
              ) : (
                filtered.map(reg => (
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
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-[2px] font-label-caps text-[10px] font-bold uppercase tracking-wider ${
                          reg.status === 'APPROVED'
                            ? 'bg-[#b0f032]/10 text-[#b0f032] border border-[#b0f032]/30'
                            : reg.status === 'WAITING_VERIFICATION'
                            ? 'bg-[#bfc2ff]/10 text-[#bfc2ff] border border-[#bfc2ff]/30'
                            : reg.status === 'REJECTED'
                            ? 'bg-[#FF2D78]/10 text-[#FF2D78] border border-[#FF2D78]/30'
                            : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                        }`}
                      >
                        {reg.status}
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
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
