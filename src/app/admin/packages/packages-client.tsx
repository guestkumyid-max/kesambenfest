'use client';

import { useState } from 'react';
import { Ticket, Plus, Edit2, CheckCircle2, XCircle, Trash2, Loader2 } from 'lucide-react';
import { TicketPackage } from '@/lib/types';
import { formatRupiah } from '@/lib/utils';

interface PackagesClientProps {
  initialPackages: TicketPackage[];
}

export function PackagesClient({ initialPackages }: PackagesClientProps) {
  const [packages, setPackages] = useState<TicketPackage[]>(initialPackages);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPkg, setEditingPkg] = useState<Partial<TicketPackage> | null>(null);
  const [saving, setSaving] = useState(false);
  const [facilitiesText, setFacilitiesText] = useState('');

  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleOpenAdd = () => {
    setEditingPkg({
      name: '',
      slug: '',
      description: '',
      price: 250000,
      participant_count: 1,
      min_age: 15,
      quota: 100,
      registered_count: 0,
      thumbnail_url: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600',
      is_active: true,
      sort_order: packages.length + 1,
    });
    setFacilitiesText('BIB Number dengan RFID Chip\nJersey Dry-Fit\nFinisher Medal\nHydration\nGoodie Bag');
    setModalOpen(true);
  };

  const handleOpenEdit = (pkg: TicketPackage) => {
    setEditingPkg({ ...pkg });
    setFacilitiesText((pkg.facilities || []).join('\n'));
    setModalOpen(true);
  };

  const handleDelete = async (pkg: TicketPackage) => {
    const confirmDelete = window.confirm(
      `Apakah Anda yakin ingin menghapus paket "${pkg.name}"?\n\nPerhatian: Paket yang dihapus tidak akan dapat dipulihkan.`
    );
    if (!confirmDelete) return;

    setDeletingId(pkg.id);
    try {
      const res = await fetch('/api/admin/packages/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: pkg.id }),
      });

      const data = await res.json();
      if (!data.success) {
        alert(data.error || 'Gagal menghapus paket tiket.');
        return;
      }

      setPackages(prev => prev.filter(p => p.id !== pkg.id));
      if (modalOpen && editingPkg?.id === pkg.id) {
        setModalOpen(false);
      }
    } catch {
      alert('Terjadi kesalahan koneksi saat menghapus paket.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPkg?.name) return;

    setSaving(true);
    const facilities = facilitiesText
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean);

    const payload = {
      ...editingPkg,
      facilities,
    };

    try {
      const res = await fetch('/api/admin/packages/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success && data.package) {
        setPackages(prev => {
          const idx = prev.findIndex(p => p.id === data.package.id);
          if (idx !== -1) {
            const copy = [...prev];
            copy[idx] = data.package;
            return copy;
          }
          return [...prev, data.package];
        });
        setModalOpen(false);
      }
    } catch {
      alert('Gagal menyimpan paket tiket.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-slate-300 uppercase tracking-wider">
            Daftar Paket ({packages.length} Kategori)
          </h2>
          <p className="text-xs text-slate-400">
            Perubahan harga, kuota, atau status akan langsung diperbarui di website pendaftaran peserta.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="px-4 py-2.5 rounded-[2px] bg-[#b0f032] hover:bg-[#b6f638] text-[#233600] font-heading font-black text-sm uppercase tracking-wider flex items-center gap-2 shadow-[0_4px_16px_rgba(176,240,50,0.3)] transition-all"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          Tambah Paket Baru
        </button>
      </div>

      {/* Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {packages.map(pkg => {
          const remaining = Math.max(0, pkg.quota - (pkg.registered_count || 0));

          return (
            <div
              key={pkg.id}
              className="bg-[#1d1e2d] border border-[#282938] hover:border-[#b0f032]/60 rounded-xl flex flex-col justify-between overflow-hidden group transition-all duration-300 shadow-md"
            >
              <div className="relative h-44 w-full bg-[#191a29]">
                <img src={pkg.thumbnail_url} alt={pkg.name} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded-[2px] bg-[#0c0d1b]/90 border border-[#282938] text-[10px] font-bold text-[#b0f032] uppercase font-label-caps">
                  {pkg.participant_count} Peserta
                </div>
                <div
                  className={`absolute top-3 right-3 px-2 py-0.5 rounded-[2px] text-[10px] font-bold uppercase font-label-caps ${
                    pkg.is_active ? 'bg-[#b0f032] text-[#233600]' : 'bg-[#191a29] text-[#918f9c] border border-[#282938]'
                  }`}
                >
                  {pkg.is_active ? 'Aktif' : 'Nonaktif'}
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white font-heading uppercase">{pkg.name}</h3>
                  <div className="text-2xl font-black text-[#b0f032] font-heading">
                    {formatRupiah(pkg.price)}
                  </div>
                  <div className="text-xs text-[#c7c5d3]">
                    Batas usia: <strong className="text-white">Min. {pkg.min_age} Tahun</strong>
                  </div>
                  <div className="text-xs text-[#c7c5d3]">
                    Kuota: <strong className="text-white">{pkg.registered_count || 0}</strong> / {pkg.quota} (Sisa {remaining})
                  </div>
                </div>

                <div className="pt-3 border-t border-[#282938] flex items-center justify-between">
                  <span className="text-[11px] text-[#918f9c] font-mono">Urutan #{pkg.sort_order}</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(pkg)}
                      className="px-3 py-1.5 rounded-[2px] bg-[#111220] hover:bg-[#b0f032] text-white hover:text-[#233600] border border-[#282938] text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors font-label-caps"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      disabled={deletingId === pkg.id}
                      onClick={() => handleDelete(pkg)}
                      className="px-2.5 py-1.5 rounded-[2px] bg-[#111220] hover:bg-[#FF2D78]/20 text-[#918f9c] hover:text-[#FF2D78] hover:border-[#FF2D78]/50 border border-[#282938] text-xs font-bold transition-colors"
                      title="Hapus Paket"
                    >
                      {deletingId === pkg.id ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-[#FF2D78]" />
                      ) : (
                        <Trash2 className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Package Modal */}
      {modalOpen && editingPkg && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1d1e2d] border border-[#282938] rounded-xl max-w-xl w-full p-6 space-y-5 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-[#282938]">
              <h3 className="text-lg font-bold text-white font-heading uppercase">
                {editingPkg.id ? 'Edit Paket Tiket' : 'Tambah Paket Tiket Baru'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-[#918f9c] hover:text-white text-xs uppercase font-label-caps font-bold"
              >
                ✕ Tutup
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-[#c7c5d3] mb-1">Nama Paket</label>
                <input
                  type="text"
                  required
                  value={editingPkg.name || ''}
                  onChange={e => setEditingPkg({ ...editingPkg, name: e.target.value })}
                  placeholder="Contoh: Single 10K Run"
                  className="w-full bg-[#111220] text-white px-3.5 py-2.5 rounded-[2px] border border-[#333443] focus:border-[#b0f032] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#c7c5d3] mb-1">Harga (Rp)</label>
                  <input
                    type="number"
                    required
                    value={editingPkg.price || 0}
                    onChange={e => setEditingPkg({ ...editingPkg, price: Number(e.target.value) })}
                    className="w-full bg-[#111220] text-white px-3.5 py-2.5 rounded-[2px] border border-[#333443] focus:border-[#b0f032] focus:outline-none font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#c7c5d3] mb-1">Jumlah Peserta</label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    required
                    value={editingPkg.participant_count || 1}
                    onChange={e => setEditingPkg({ ...editingPkg, participant_count: Number(e.target.value) })}
                    className="w-full bg-[#111220] text-white px-3.5 py-2.5 rounded-[2px] border border-[#333443] focus:border-[#b0f032] focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#c7c5d3] mb-1">Usia Minimal (Tahun)</label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={editingPkg.min_age || 2}
                    onChange={e => setEditingPkg({ ...editingPkg, min_age: Number(e.target.value) })}
                    className="w-full bg-[#111220] text-white px-3.5 py-2.5 rounded-[2px] border border-[#333443] focus:border-[#b0f032] focus:outline-none font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#c7c5d3] mb-1">Total Kuota Tiket</label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={editingPkg.quota || 100}
                    onChange={e => setEditingPkg({ ...editingPkg, quota: Number(e.target.value) })}
                    className="w-full bg-[#111220] text-white px-3.5 py-2.5 rounded-[2px] border border-[#333443] focus:border-[#b0f032] focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#c7c5d3] mb-1">Deskripsi Paket</label>
                <textarea
                  rows={2}
                  value={editingPkg.description || ''}
                  onChange={e => setEditingPkg({ ...editingPkg, description: e.target.value })}
                  className="w-full bg-[#111220] text-white px-3.5 py-2.5 rounded-[2px] border border-[#333443] focus:border-[#b0f032] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#c7c5d3] mb-1">
                  Fasilitas Peserta (1 baris per fasilitas):
                </label>
                <textarea
                  rows={4}
                  value={facilitiesText}
                  onChange={e => setFacilitiesText(e.target.value)}
                  className="w-full bg-[#111220] text-white px-3.5 py-2.5 rounded-[2px] border border-[#333443] focus:border-[#b0f032] focus:outline-none font-mono text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#c7c5d3] mb-1">URL Thumbnail Gambar</label>
                <input
                  type="url"
                  value={editingPkg.thumbnail_url || ''}
                  onChange={e => setEditingPkg({ ...editingPkg, thumbnail_url: e.target.value })}
                  className="w-full bg-[#111220] text-white px-3.5 py-2.5 rounded-[2px] border border-[#333443] focus:border-[#b0f032] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingPkg.is_active ?? true}
                    onChange={e => setEditingPkg({ ...editingPkg, is_active: e.target.checked })}
                    className="w-4 h-4 rounded-[2px] text-[#b0f032] bg-[#111220] border-[#333443] focus:ring-[#b0f032]"
                  />
                  <span className="text-white font-semibold">Paket Aktif (Dapat Dipesan di Website)</span>
                </label>
              </div>

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#282938]">
                {editingPkg.id ? (
                  <button
                    type="button"
                    disabled={deletingId === editingPkg.id}
                    onClick={() => {
                      const fullPkg = packages.find(p => p.id === editingPkg.id);
                      if (fullPkg) handleDelete(fullPkg);
                    }}
                    className="px-3.5 py-2 rounded-[2px] bg-[#111220] hover:bg-[#FF2D78]/20 text-[#FF2D78] border border-[#FF2D78]/40 hover:border-[#FF2D78] font-bold text-xs uppercase font-label-caps flex items-center gap-1.5 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Hapus Paket Ini
                  </button>
                ) : (
                  <div />
                )}

                <div className="flex items-center gap-2">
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
                    Simpan Paket
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
