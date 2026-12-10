'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Tag, Plus, Edit2, Trash2, Loader2, CheckCircle2, AlertCircle, Calendar, Percent, Banknote } from 'lucide-react';
import { Voucher } from '@/lib/types';
import { formatRupiah } from '@/lib/utils';

interface VouchersClientProps {
  initialVouchers: Voucher[];
}

export function VouchersClient({ initialVouchers }: VouchersClientProps) {
  const router = useRouter();
  const [vouchers, setVouchers] = useState<Voucher[]>(initialVouchers);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingVoucher, setEditingVoucher] = useState<Partial<Voucher> | null>(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [modalError, setModalError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const toWibDateInput = (isoOrDate?: string) => {
    if (!isoOrDate) return '';
    const d = new Date(isoOrDate);
    if (isNaN(d.getTime())) return '';
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' }).format(d);
  };

  const handleOpenAdd = () => {
    const today = toWibDateInput(new Date().toISOString());
    const nextMonth = toWibDateInput(new Date(Date.now() + 86400000 * 30).toISOString());
    setModalError(null);
    setEditingVoucher({
      code: '',
      name: '',
      discount_type: 'PERCENTAGE',
      discount_value: 10,
      minimum_transaction: 0,
      maximum_discount: undefined,
      usage_limit: 100,
      used_count: 0,
      start_date: today,
      end_date: nextMonth,
      is_active: true,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (v: Voucher) => {
    setModalError(null);
    setEditingVoucher({
      ...v,
      start_date: toWibDateInput(v.start_date),
      end_date: toWibDateInput(v.end_date),
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setModalError(null);

    if (!editingVoucher?.code || !editingVoucher?.discount_value) {
      setModalError('Kode promo dan nilai diskon wajib diisi.');
      return;
    }

    setSaving(true);
    setStatusMessage(null);

    try {
      const res = await fetch('/api/admin/vouchers/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingVoucher),
      });
      const data = await res.json();
      if (data.success && data.voucher) {
        setVouchers(prev => {
          const idx = prev.findIndex(item => item.id === data.voucher.id);
          if (idx !== -1) {
            const copy = [...prev];
            copy[idx] = data.voucher;
            return copy;
          }
          return [data.voucher, ...prev];
        });
        setModalOpen(false);
        router.refresh();
        setStatusMessage({ type: 'success', text: `Voucher ${data.voucher.code} berhasil disimpan ke database!` });
      } else {
        setModalError(data.error || 'Gagal menyimpan voucher ke Supabase.');
      }
    } catch {
      setModalError('Terjadi kesalahan jaringan saat menyimpan voucher.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (v: Voucher) => {
    if (!confirm(`Yakin ingin menghapus voucher "${v.code}"? Tindakan ini tidak dapat dibatalkan.`)) return;

    setDeletingId(v.id);
    setStatusMessage(null);

    try {
      const res = await fetch('/api/admin/vouchers/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: v.id }),
      });
      const data = await res.json();
      if (data.success) {
        setVouchers(prev => prev.filter(item => item.id !== v.id));
        router.refresh();
        setStatusMessage({ type: 'success', text: `Voucher ${v.code} berhasil dihapus.` });
      } else {
        setStatusMessage({ type: 'error', text: data.error || 'Gagal menghapus voucher dari Supabase.' });
      }
    } catch {
      setStatusMessage({ type: 'error', text: 'Terjadi kesalahan sistem saat menghapus voucher.' });
    } finally {
      setDeletingId(null);
    }
  };

  const getVoucherStatus = (v: Voucher) => {
    if (!v.is_active) {
      return { label: 'Nonaktif', color: 'bg-slate-800 text-slate-400 border-slate-700' };
    }
    const now = new Date();
    if (v.start_date && new Date(v.start_date) > now) {
      return { label: 'Belum Mulai', color: 'bg-amber-500/10 text-amber-400 border-amber-500/30' };
    }
    if (v.end_date && new Date(v.end_date) < now) {
      return { label: 'Kedaluwarsa', color: 'bg-rose-500/10 text-rose-400 border-rose-500/30' };
    }
    if (v.usage_limit && (v.used_count || 0) >= v.usage_limit) {
      return { label: 'Kuota Habis', color: 'bg-purple-500/10 text-purple-400 border-purple-500/30' };
    }
    return { label: 'Aktif', color: 'bg-[#b0f032]/10 text-[#b0f032] border-[#b0f032]/30' };
  };

  return (
    <div className="space-y-6">
      {statusMessage && (
        <div
          className={`p-4 rounded-[2px] text-xs flex items-center gap-3 transition-all ${statusMessage.type === 'success'
              ? 'bg-[#b0f032]/10 border border-[#b0f032]/30 text-[#b0f032]'
              : 'bg-[#FF2D78]/10 border border-[#FF2D78]/30 text-[#FF2D78]'
            }`}
        >
          {statusMessage.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-[#b0f032] shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 text-[#FF2D78] shrink-0" />
          )}
          <span className="font-semibold">{statusMessage.text}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-bold text-slate-300 uppercase tracking-wider">
            Daftar Kode Promo ({vouchers.length} Voucher)
          </h2>
          <p className="text-xs text-slate-400">
            Kelola diskon nominal, persentase, batas transaksi, masa berlaku, dan kuota pemakaian promo.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="px-4 py-2.5 rounded-[2px] bg-[#b0f032] hover:bg-[#b6f638] text-[#233600] font-heading font-black text-sm uppercase tracking-wider flex items-center gap-2 shadow-[0_4px_16px_rgba(176,240,50,0.3)] transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          Tambah Voucher
        </button>
      </div>

      {vouchers.length === 0 ? (
        <div className="bg-[#111220] border border-[#282938] rounded-xl p-12 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-[#1d1e2d] text-[#b0f032] flex items-center justify-center mx-auto">
            <Tag className="w-6 h-6" />
          </div>
          <h3 className="font-heading text-lg font-bold text-white uppercase">Belum Ada Voucher</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Buat kode promo pertama Anda untuk menarik lebih banyak pendaftar tiket lomba.
          </p>
          <button
            type="button"
            onClick={handleOpenAdd}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#b0f032] text-[#233600] font-heading font-black text-xs uppercase tracking-wider rounded-[2px] mt-2"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" /> Buat Voucher Baru
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {vouchers.map(v => {
            const status = getVoucherStatus(v);
            const usagePercent = v.usage_limit ? Math.min(100, Math.round(((v.used_count || 0) / v.usage_limit) * 100)) : 0;

            return (
              <div
                key={v.id}
                className="bg-[#1d1e2d] border border-[#282938] rounded-xl p-5 space-y-4 relative group hover:border-[#b0f032]/60 transition-all shadow-md flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-xl font-black text-[#b0f032] tracking-wider block">
                        {v.code}
                      </span>
                      <div className="text-xs font-semibold text-white mt-0.5 uppercase font-heading">{v.name}</div>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-[2px] text-[10px] font-bold uppercase font-label-caps border ${status.color}`}
                    >
                      {status.label}
                    </span>
                  </div>

                  <div className="bg-[#111220] p-3.5 rounded-[2px] border border-[#282938] space-y-2.5 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="text-[#918f9c] flex items-center gap-1.5">
                        {v.discount_type === 'PERCENTAGE' ? <Percent className="w-3.5 h-3.5" /> : <Banknote className="w-3.5 h-3.5" />}
                        Diskon:
                      </span>
                      <span className="font-bold text-white font-mono">
                        {v.discount_type === 'PERCENTAGE'
                          ? `${v.discount_value}% ${v.maximum_discount ? `(Maks ${formatRupiah(v.maximum_discount)})` : ''}`
                          : formatRupiah(v.discount_value)}
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-[#918f9c]">Min. Transaksi:</span>
                      <span className="font-semibold text-[#c7c5d3] font-mono">
                        {v.minimum_transaction ? formatRupiah(v.minimum_transaction) : 'Tanpa Minimum'}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-[#918f9c]">Kuota Terpakai:</span>
                        <span className="font-bold text-[#b0f032] font-mono">
                          {v.used_count || 0} / {v.usage_limit || '∞'}
                        </span>
                      </div>
                      {v.usage_limit ? (
                        <div className="w-full bg-[#191a29] h-1.5 rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all ${usagePercent >= 100 ? 'bg-rose-500' : usagePercent >= 75 ? 'bg-amber-400' : 'bg-[#b0f032]'
                              }`}
                            style={{ width: `${usagePercent}%` }}
                          />
                        </div>
                      ) : null}
                    </div>

                    <div className="pt-1 border-t border-[#282938]/60 flex items-center justify-between text-[11px] text-[#918f9c]">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-slate-400" />
                        Periode:
                      </span>
                      <span className="font-mono text-slate-300">
                        {v.start_date ? new Date(v.start_date).toLocaleDateString('id-ID', { timeZone: 'Asia/Jakarta', day: '2-digit', month: 'short' }) : '-'} s/d{' '}
                        {v.end_date ? new Date(v.end_date).toLocaleDateString('id-ID', { timeZone: 'Asia/Jakarta', day: '2-digit', month: 'short', year: 'numeric' }) : 'Seterusnya'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 flex items-center justify-end gap-2 border-t border-[#282938]">
                  <button
                    type="button"
                    onClick={() => handleDelete(v)}
                    disabled={deletingId === v.id}
                    className="px-3 py-1.5 rounded-[2px] bg-[#111220] hover:bg-rose-950 text-rose-400 hover:text-rose-300 border border-rose-900/50 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors font-label-caps disabled:opacity-50"
                  >
                    {deletingId === v.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
                    Hapus
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenEdit(v)}
                    className="px-3 py-1.5 rounded-[2px] bg-[#111220] hover:bg-[#b0f032] text-white hover:text-[#233600] border border-[#282938] text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors font-label-caps"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    Edit
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal Form */}
      {modalOpen && editingVoucher && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0c1322] border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-5 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white font-heading uppercase">
                {editingVoucher.id ? 'Edit Voucher' : 'Tambah Voucher Baru'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-slate-400 hover:text-white text-xs px-2 py-1 rounded"
              >
                ✕ Tutup
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-200 mb-1">Kode Voucher</label>
                <input
                  type="text"
                  required
                  value={editingVoucher.code || ''}
                  onChange={e => setEditingVoucher({ ...editingVoucher, code: e.target.value.toUpperCase() })}
                  placeholder="Contoh: PROMORUN2026"
                  className="form-input-field uppercase font-mono tracking-wider font-bold"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-200 mb-1">Nama Promo</label>
                <input
                  type="text"
                  required
                  value={editingVoucher.name || ''}
                  onChange={e => setEditingVoucher({ ...editingVoucher, name: e.target.value })}
                  placeholder="Contoh: Diskon Komunitas 15%"
                  className="form-input-field"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-200 mb-1">Tipe Diskon</label>
                  <select
                    value={editingVoucher.discount_type || 'PERCENTAGE'}
                    onChange={e =>
                      setEditingVoucher({
                        ...editingVoucher,
                        discount_type: e.target.value as 'PERCENTAGE' | 'NOMINAL',
                      })
                    }
                    className="form-input-field"
                  >
                    <option value="PERCENTAGE">Persentase (%)</option>
                    <option value="NOMINAL">Nominal Rupiah (Rp)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-200 mb-1">
                    {editingVoucher.discount_type === 'PERCENTAGE' ? 'Nilai Diskon (%)' : 'Nilai Diskon (Rp)'}
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={editingVoucher.discount_value || 0}
                    onChange={e => setEditingVoucher({ ...editingVoucher, discount_value: Number(e.target.value) })}
                    className="form-input-field font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-200 mb-1">Min. Transaksi (Rp)</label>
                  <input
                    type="number"
                    min={0}
                    value={editingVoucher.minimum_transaction || 0}
                    onChange={e =>
                      setEditingVoucher({ ...editingVoucher, minimum_transaction: Number(e.target.value) })
                    }
                    className="form-input-field font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-200 mb-1">Maks. Diskon (Rp, opsional)</label>
                  <input
                    type="number"
                    min={0}
                    value={editingVoucher.maximum_discount ?? ''}
                    onChange={e =>
                      setEditingVoucher({
                        ...editingVoucher,
                        maximum_discount: e.target.value ? Number(e.target.value) : undefined,
                      })
                    }
                    className="form-input-field font-mono"
                    placeholder="Kosongkan jika bebas"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-200 mb-1">Tanggal Mulai Berlaku</label>
                  <input
                    type="date"
                    required
                    value={editingVoucher.start_date || ''}
                    onChange={e => setEditingVoucher({ ...editingVoucher, start_date: e.target.value })}
                    className="form-input-field font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-200 mb-1">Tanggal Berakhir</label>
                  <input
                    type="date"
                    required
                    value={editingVoucher.end_date || ''}
                    onChange={e => setEditingVoucher({ ...editingVoucher, end_date: e.target.value })}
                    className="form-input-field font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-200 mb-1">Batas Kuota Pemakaian</label>
                <input
                  type="number"
                  min={1}
                  value={editingVoucher.usage_limit || 100}
                  onChange={e => setEditingVoucher({ ...editingVoucher, usage_limit: Number(e.target.value) })}
                  className="form-input-field font-mono"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={editingVoucher.is_active ?? true}
                    onChange={e => setEditingVoucher({ ...editingVoucher, is_active: e.target.checked })}
                    className="w-4 h-4 rounded-[2px] text-[#b0f032] bg-[#111220] border-[#333443] focus:ring-[#b0f032]"
                  />
                  <span className="text-white font-semibold">Aktifkan Voucher Ini</span>
                </label>
              </div>

              {modalError && (
                <div className="p-3 rounded-[2px] bg-[#FF2D78]/10 border border-[#FF2D78]/30 text-[#FF2D78] text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{modalError}</span>
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#282938]">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-[2px] bg-[#191a29] hover:bg-[#282938] text-white font-bold text-xs uppercase font-label-caps"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2.5 rounded-[2px] bg-[#b0f032] hover:bg-[#b6f638] text-[#233600] font-heading font-black text-xs uppercase tracking-wider flex items-center gap-1.5 disabled:opacity-50 shadow-[0_4px_16px_rgba(176,240,50,0.3)] transition-all"
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                  Simpan Voucher
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
