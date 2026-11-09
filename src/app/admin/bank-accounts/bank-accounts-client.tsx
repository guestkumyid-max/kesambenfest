'use client';

import { useState } from 'react';
import { CreditCard, Plus, Edit2, Trash2, Check, Copy, Loader2 } from 'lucide-react';
import { BankAccount } from '@/lib/types';

interface BankAccountsClientProps {
  initialBankAccounts: BankAccount[];
}

export function BankAccountsClient({ initialBankAccounts }: BankAccountsClientProps) {
  const [banks, setBanks] = useState<BankAccount[]>(initialBankAccounts);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBank, setEditingBank] = useState<Partial<BankAccount> | null>(null);
  const [saving, setSaving] = useState(false);

  const handleOpenAdd = () => {
    setEditingBank({
      bank_name: '',
      account_number: '',
      account_holder: 'PT NUSANTARA EVENT LARI',
      logo_url: '',
      is_active: true,
      sort_order: banks.length + 1,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (bank: BankAccount) => {
    setEditingBank({ ...bank });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBank?.bank_name || !editingBank?.account_number) return;

    setSaving(true);
    try {
      const res = await fetch('/api/admin/bank-accounts/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingBank),
      });
      const data = await res.json();
      if (data.success && data.bankAccount) {
        setBanks(prev => {
          const idx = prev.findIndex(b => b.id === data.bankAccount.id);
          if (idx !== -1) {
            const copy = [...prev];
            copy[idx] = data.bankAccount;
            return copy;
          }
          return [...prev, data.bankAccount];
        });
        setModalOpen(false);
      }
    } catch {
      alert('Gagal menyimpan rekening bank.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-slate-300 uppercase tracking-wider">
            Rekening Pembayaran ({banks.length} Bank)
          </h2>
          <p className="text-xs text-slate-400">
            Daftar rekening bank resmi untuk transfer pembayaran tiket peserta.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="px-4 py-2.5 rounded-[2px] bg-[#b0f032] hover:bg-[#b6f638] text-[#233600] font-heading font-black text-sm uppercase tracking-wider flex items-center gap-2 shadow-[0_4px_16px_rgba(176,240,50,0.3)] transition-all"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          Tambah Rekening
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {banks.map(bank => (
          <div key={bank.id} className="bg-[#1d1e2d] border border-[#282938] rounded-xl p-5 space-y-4 relative group hover:border-[#b0f032]/60 transition-all shadow-md">
            <div className="flex items-center justify-between">
              <span className="font-heading font-bold text-white text-lg uppercase tracking-wider">{bank.bank_name}</span>
              {bank.logo_url && <img src={bank.logo_url} alt={bank.bank_name} className="h-6 object-contain" />}
            </div>

            <div className="bg-[#111220] p-3.5 rounded-[2px] border border-[#282938] space-y-1">
              <div className="text-[10px] text-[#918f9c] uppercase font-label-caps font-bold">Nomor Rekening</div>
              <div className="text-xl font-mono font-black text-[#b0f032] tracking-wider">
                {bank.account_number}
              </div>
              <div className="text-xs text-[#c7c5d3]">a.n. {bank.account_holder}</div>
            </div>

            <div className="pt-2 flex items-center justify-between text-xs">
              <span
                className={`px-2 py-0.5 rounded-[2px] text-[10px] font-bold uppercase font-label-caps ${
                  bank.is_active
                    ? 'bg-[#b0f032]/10 text-[#b0f032] border border-[#b0f032]/30'
                    : 'bg-[#191a29] text-[#918f9c] border border-[#282938]'
                }`}
              >
                {bank.is_active ? 'Aktif' : 'Nonaktif'}
              </span>

              <button
                type="button"
                onClick={() => handleOpenEdit(bank)}
                className="px-3 py-1.5 rounded-[2px] bg-[#111220] hover:bg-[#b0f032] text-white hover:text-[#233600] border border-[#282938] flex items-center gap-1.5 font-label-caps text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <Edit2 className="w-3.5 h-3.5" />
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {modalOpen && editingBank && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0c1322] border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white font-heading uppercase">
                {editingBank.id ? 'Edit Rekening Bank' : 'Tambah Rekening Bank'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-slate-400 hover:text-white text-xs"
              >
                ✕ Tutup
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-200 mb-1">Nama Bank</label>
                <input
                  type="text"
                  required
                  value={editingBank.bank_name || ''}
                  onChange={e => setEditingBank({ ...editingBank, bank_name: e.target.value })}
                  placeholder="Contoh: Bank Central Asia (BCA)"
                  className="form-input-field"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-200 mb-1">Nomor Rekening</label>
                <input
                  type="text"
                  required
                  value={editingBank.account_number || ''}
                  onChange={e => setEditingBank({ ...editingBank, account_number: e.target.value })}
                  placeholder="Contoh: 8001234567"
                  className="form-input-field font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-200 mb-1">Nama Pemilik Rekening</label>
                <input
                  type="text"
                  required
                  value={editingBank.account_holder || ''}
                  onChange={e => setEditingBank({ ...editingBank, account_holder: e.target.value })}
                  placeholder="Contoh: PT NUSANTARA EVENT LARI"
                  className="form-input-field"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-200 mb-1">URL Logo Bank (SVG/PNG)</label>
                <input
                  type="url"
                  value={editingBank.logo_url || ''}
                  onChange={e => setEditingBank({ ...editingBank, logo_url: e.target.value })}
                  className="form-input-field"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingBank.is_active ?? true}
                    onChange={e => setEditingBank({ ...editingBank, is_active: e.target.checked })}
                    className="w-4 h-4 rounded-[2px] text-[#b0f032] bg-[#111220] border-[#333443] focus:ring-[#b0f032]"
                  />
                  <span className="text-white font-semibold">Tampilkan pada Halaman Pembayaran</span>
                </label>
              </div>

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
                  className="px-5 py-2.5 rounded-[2px] bg-[#b0f032] hover:bg-[#b6f638] text-[#233600] font-heading font-black text-xs uppercase tracking-wider flex items-center gap-1.5 disabled:opacity-50 shadow-[0_4px_16px_rgba(176,240,50,0.3)]"
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                  Simpan Rekening
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
