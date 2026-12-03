'use client';

import { useState, useEffect, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, Download, Users, Tag, Filter, RefreshCw, Pencil } from 'lucide-react';
import { Participant, RegistrationStatus } from '@/lib/types';

interface ParticipantRow extends Participant {
  status: RegistrationStatus;
  registration_code: string;
}

interface ParticipantsClientProps {
  participants?: ParticipantRow[];
  initialParticipants?: ParticipantRow[];
}

export function ParticipantsClient({ participants, initialParticipants }: ParticipantsClientProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const allParticipants = participants || initialParticipants || [];
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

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

    // Auto-refresh poll every 12 seconds while on page
    const interval = setInterval(onSync, 12000);

    return () => {
      window.removeEventListener('focus', onSync);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      clearInterval(interval);
    };
  }, [router]);

  // Filter logic
  const filtered = allParticipants.filter(p => {
    const matchesSearch =
      p.full_name.toLowerCase().includes(search.toLowerCase()) ||
      p.bib_number.toLowerCase().includes(search.toLowerCase()) ||
      p.username.toLowerCase().includes(search.toLowerCase()) ||
      p.email.toLowerCase().includes(search.toLowerCase()) ||
      p.registration_code.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = !statusFilter || p.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Export to CSV
  const handleExportCSV = () => {
    const headers = [
      'BIB Number',
      'BIB Name',
      'Username',
      'Full Name',
      'Category',
      'Gender',
      'Birth Date',
      'Identity Type',
      'Identity Number',
      'Email',
      'WhatsApp',
      'Blood Type',
      'Community',
      'Emergency Name',
      'Emergency Relation',
      'Emergency Phone',
      'Registration Code',
      'Payment Status',
    ];

    const rows = filtered.map(p => [
      `"${p.bib_number}"`,
      `"${p.bib_name || p.full_name.slice(0, 16).toUpperCase()}"`,
      `"${p.username}"`,
      `"${p.full_name}"`,
      `"${p.category_variant || ''}"`,
      `"${p.gender}"`,
      `"${p.birth_date}"`,
      `"${p.identity_type}"`,
      `"${p.identity_number}"`,
      `"${p.email}"`,
      `"${p.whatsapp || ''}"`,
      `"${p.blood_type || ''}"`,
      `"${p.community || ''}"`,
      `"${p.emergency_name}"`,
      `"${p.emergency_relation}"`,
      `"${p.emergency_phone}"`,
      `"${p.registration_code}"`,
      `"${p.status}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `kesambenfest-participants-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 font-body">
      {/* Search & Filter Toolbar */}
      <div className="bg-[#1d1e2d] border border-[#282938] rounded-xl p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 shadow-md">
        <div className="relative flex-1">
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Cari nomor BIB, username, nama peserta, email, atau kode registrasi..."
            className="form-input-field pl-10 text-xs"
          />
          <Search className="w-4 h-4 text-[#918f9c] absolute left-3.5 top-1/2 -translate-y-1/2" />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="form-input-field !w-auto text-xs"
          >
            <option value="">Semua Status</option>
            <option value="APPROVED">Disetujui (Lunas)</option>
            <option value="WAITING_VERIFICATION">Menunggu Verifikasi</option>
            <option value="PENDING_PAYMENT">Menunggu Pembayaran</option>
            <option value="REJECTED">Ditolak</option>
            <option value="EXPIRED">Kedaluwarsa</option>
            <option value="CANCELLED">Dibatalkan / Refund</option>
          </select>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={isPending}
            className="px-3.5 py-2.5 rounded-[2px] bg-[#111220] border border-[#282938] hover:border-[#b0f032] text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2 transition-colors shrink-0 font-label-caps disabled:opacity-60 cursor-pointer"
            title="Sinkronkan data peserta realtime"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[#b0f032] ${isPending ? 'animate-spin' : ''}`} />
            <span>{isPending ? 'Memuat...' : 'Refresh'}</span>
          </button>

          <button
            type="button"
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-[2px] bg-[#111220] border border-[#282938] hover:border-[#b0f032] text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2 transition-colors shrink-0 font-label-caps"
          >
            <Download className="w-4 h-4 text-[#b0f032]" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Master Participants Table */}
      <div className="bg-[#1d1e2d] border border-[#282938] rounded-xl overflow-hidden p-0 shadow-lg">
        <div className="sm:hidden px-4 py-2 bg-[#141522] border-b border-[#282938] text-[11px] text-[#918f9c]">
          ↔ Geser tabel secara horizontal untuk melihat semua data
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#c7c5d3] min-w-[950px]">
            <thead className="bg-[#111220] text-[#918f9c] uppercase font-label-caps text-[10px] tracking-wider border-b border-[#282938]">
              <tr>
                <th className="py-3.5 px-4">Nomor & Nama BIB</th>
                <th className="py-3.5 px-4">Username</th>
                <th className="py-3.5 px-4">Nama Peserta</th>
                <th className="py-3.5 px-4">Identitas (NIK)</th>
                <th className="py-3.5 px-4">Kontak</th>
                <th className="py-3.5 px-4">Status Pembayaran</th>
                <th className="py-3.5 px-4 text-right">ID Registrasi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#282938]/60">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-[#918f9c]">
                    Tidak ada data peserta yang ditemukan.
                  </td>
                </tr>
              ) : (
                filtered.map((p, idx) => (
                  <tr key={p.id || idx} className="hover:bg-[#282938]/40 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-mono font-black text-[#b0f032] text-sm">
                        {p.bib_number}
                      </div>
                      <div className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">
                        {p.bib_name || p.full_name.slice(0, 16).toUpperCase()}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[#bfc2ff]">@{p.username}</td>
                    <td className="py-3.5 px-4 font-semibold text-white">
                      {p.full_name}
                      <div className="text-[10px] text-[#918f9c]">{p.community || 'Individu'}</div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[#918f9c]">
                      {p.identity_number && p.identity_number !== '-' ? (
                        <>
                          <span className="text-[#918f9c]">{p.identity_type}:</span> {p.identity_number}
                        </>
                      ) : (
                        <span className="text-slate-600">-</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-[#918f9c]">
                      <div className="text-white">{p.email}</div>
                      <div className="text-[11px] text-[#918f9c]">{p.whatsapp || '-'}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-[2px] font-label-caps text-[10px] font-bold uppercase tracking-wider ${
                          p.status === 'APPROVED'
                            ? 'bg-[#b0f032]/10 text-[#b0f032] border border-[#b0f032]/30'
                            : p.status === 'WAITING_VERIFICATION'
                            ? 'bg-[#bfc2ff]/10 text-[#bfc2ff] border border-[#bfc2ff]/30'
                            : p.status === 'REJECTED'
                            ? 'bg-[#FF2D78]/10 text-[#FF2D78] border border-[#FF2D78]/30'
                            : p.status === 'EXPIRED'
                            ? 'bg-red-500/10 text-red-400 border border-red-500/30'
                            : p.status === 'CANCELLED'
                            ? 'bg-slate-500/20 text-slate-400 border border-slate-500/30'
                            : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                        }`}
                      >
                        {p.status === 'CANCELLED' ? 'DIBATALKAN' : p.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center justify-end gap-2">
                        <span className="font-mono text-xs text-[#b0f032] font-bold">{p.registration_code}</span>
                        {p.registration_id && (
                          <Link
                            href={`/admin/registrations/${p.registration_id}`}
                            className="px-2 py-1 rounded-[2px] bg-[#111220] hover:bg-[#b0f032] text-white hover:text-[#233600] border border-[#282938] hover:border-[#b0f032] font-bold uppercase tracking-wider text-[10px] transition-colors inline-flex items-center gap-1 font-label-caps"
                            title="Buka detail pendaftaran untuk edit data peserta ini"
                          >
                            <Pencil className="w-3 h-3" />
                            Edit
                          </Link>
                        )}
                      </div>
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
