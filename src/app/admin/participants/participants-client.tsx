'use client';

import { useState } from 'react';
import { Search, Download, Users, Tag, Filter } from 'lucide-react';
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
  const allParticipants = participants || initialParticipants || [];
  const [search, setSearch] = useState('');
  const [jerseyFilter, setJerseyFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  // Filter logic
  const filtered = allParticipants.filter(p => {
    const matchesSearch =
      p.full_name.toLowerCase().includes(search.toLowerCase()) ||
      p.bib_number.toLowerCase().includes(search.toLowerCase()) ||
      p.username.toLowerCase().includes(search.toLowerCase()) ||
      p.email.toLowerCase().includes(search.toLowerCase()) ||
      p.registration_code.toLowerCase().includes(search.toLowerCase());

    const matchesJersey = !jerseyFilter || p.jersey_size === jerseyFilter;
    const matchesStatus = !statusFilter || p.status === statusFilter;

    return matchesSearch && matchesJersey && matchesStatus;
  });

  // Jersey size count summary
  const jerseyCounts = allParticipants.reduce<Record<string, number>>((acc, p) => {
    acc[p.jersey_size] = (acc[p.jersey_size] || 0) + 1;
    return acc;
  }, {});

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
      'Jersey Size',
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
      `"${p.jersey_size}"`,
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
      {/* Jersey Size Summary Chips */}
      <div className="bg-[#1d1e2d] border border-[#282938] rounded-xl p-4 shadow-md">
        <div className="font-label-caps text-[10px] font-bold text-[#918f9c] uppercase tracking-wider mb-2">
          Rekap Ukuran Jersey ({filtered.length} Peserta):
        </div>
        <div className="flex flex-wrap gap-2">
          {['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'].map(size => (
            <div
              key={size}
              onClick={() => setJerseyFilter(jerseyFilter === size ? '' : size)}
              className={`px-3 py-1.5 rounded-[2px] border text-xs font-bold flex items-center gap-2 cursor-pointer transition-colors ${
                jerseyFilter === size
                  ? 'bg-[#b0f032] text-[#233600] border-[#b0f032]'
                  : 'bg-[#111220] border-[#282938] text-[#c7c5d3] hover:border-[#b0f032]/40'
              }`}
            >
              <span className="font-label-caps">{size}:</span>
              <span className="font-mono">{jerseyCounts[size] || 0}</span>
            </div>
          ))}
        </div>
      </div>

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
            value={jerseyFilter}
            onChange={e => setJerseyFilter(e.target.value)}
            className="form-input-field !w-auto text-xs"
          >
            <option value="">Semua Jersey</option>
            {['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'].map(s => (
              <option key={s} value={s}>
                Jersey {s}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="form-input-field !w-auto text-xs"
          >
            <option value="">Semua Status</option>
            <option value="APPROVED">Disetujui (Lunas)</option>
            <option value="WAITING_VERIFICATION">Menunggu Verifikasi</option>
            <option value="PENDING_PAYMENT">Menunggu Pembayaran</option>
          </select>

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
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#c7c5d3]">
            <thead className="bg-[#111220] text-[#918f9c] uppercase font-label-caps text-[10px] tracking-wider border-b border-[#282938]">
              <tr>
                <th className="py-3.5 px-4">Nomor & Nama BIB</th>
                <th className="py-3.5 px-4">Username</th>
                <th className="py-3.5 px-4">Nama Peserta</th>
                <th className="py-3.5 px-4">Identitas (NIK)</th>
                <th className="py-3.5 px-4">Jersey</th>
                <th className="py-3.5 px-4">Kontak</th>
                <th className="py-3.5 px-4">Status Pembayaran</th>
                <th className="py-3.5 px-4 text-right">ID Registrasi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#282938]/60">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-[#918f9c]">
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
                      <span className="text-[#918f9c]">{p.identity_type}:</span> {p.identity_number}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-white">
                      <span className="px-2 py-0.5 rounded-[2px] bg-[#111220] border border-[#282938] text-[#b0f032] font-mono">
                        {p.jersey_size}
                      </span>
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
                            : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <span className="font-mono text-xs text-[#b0f032] font-bold">{p.registration_code}</span>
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
