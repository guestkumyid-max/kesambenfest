'use client';

import { useState, useRef } from 'react';
import { Image as ImageIcon, Plus, Edit2, Trash2, Loader2, ExternalLink, Upload, CheckCircle2, AlertCircle } from 'lucide-react';
import imageCompression from 'browser-image-compression';
import { MediaPartner } from '@/lib/types';

interface MediaPartnersClientProps {
  initialMediaPartners: MediaPartner[];
}

export function MediaPartnersClient({ initialMediaPartners }: MediaPartnersClientProps) {
  const [partners, setPartners] = useState<MediaPartner[]>(initialMediaPartners);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPartner, setEditingPartner] = useState<Partial<MediaPartner> | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleOpenAdd = () => {
    setEditingPartner({
      name: '',
      type: 'SPONSOR',
      logo_url: '',
      website_url: '',
      is_active: true,
      sort_order: partners.length + 1,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (p: MediaPartner) => {
    setEditingPartner({ ...p });
    setModalOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingLogo(true);
    setStatusMessage(null);

    try {
      let fileToSend: File = file;

      // Kompresi dan konversi otomatis ke WebP di sisi browser
      if (file.type !== 'image/svg+xml') {
        try {
          const compressedBlob = await imageCompression(file, {
            maxSizeMB: 0.3, // Maksimal 300KB
            maxWidthOrHeight: 800, // Dimensi optimal untuk logo sponsor
            useWebWorker: true,
            fileType: 'image/webp',
            initialQuality: 0.85,
          });

          const baseName = file.name.replace(/\.[^/.]+$/, '').replace(/[^a-zA-Z0-9_-]/g, '_');
          fileToSend = new File([compressedBlob], `${baseName}.webp`, { type: 'image/webp' });
        } catch (compressErr) {
          console.warn('Browser compression fallback to original:', compressErr);
        }
      }

      const formData = new FormData();
      formData.append('file', fileToSend);

      const res = await fetch('/api/admin/media-partners/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.success && data.url) {
        setEditingPartner(prev => (prev ? { ...prev, logo_url: data.url } : null));
        const sizeKb = data.sizeBytes ? Math.round(data.sizeBytes / 1024) : Math.round(fileToSend.size / 1024);
        setStatusMessage({
          type: 'success',
          text: `Logo berhasil dikompres ke format WebP (${sizeKb} KB) dan tersimpan di Supabase Storage!`,
        });
      } else {
        setStatusMessage({ type: 'error', text: data.error || 'Gagal mengunggah file logo.' });
      }
    } catch {
      setStatusMessage({ type: 'error', text: 'Terjadi gangguan jaringan saat mengunggah file logo.' });
    } finally {
      setUploadingLogo(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPartner?.name || !editingPartner?.logo_url) {
      setStatusMessage({ type: 'error', text: 'Nama mitra dan logo wajib diisi.' });
      return;
    }

    setSaving(true);
    setStatusMessage(null);

    try {
      const res = await fetch('/api/admin/media-partners/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingPartner),
      });
      const data = await res.json();
      if (data.success && data.mediaPartner) {
        setPartners(prev => {
          const idx = prev.findIndex(item => item.id === data.mediaPartner.id);
          if (idx !== -1) {
            const copy = [...prev];
            copy[idx] = data.mediaPartner;
            return copy;
          }
          return [...prev, data.mediaPartner];
        });
        setModalOpen(false);
        setStatusMessage({ type: 'success', text: `Mitra ${data.mediaPartner.name} berhasil disimpan ke database!` });
      } else {
        setStatusMessage({ type: 'error', text: data.error || 'Gagal menyimpan mitra ke Supabase.' });
      }
    } catch {
      setStatusMessage({ type: 'error', text: 'Terjadi kesalahan sistem saat menyimpan mitra.' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (p: MediaPartner) => {
    if (!confirm(`Hapus mitra "${p.name}"? Logo dan data sponsor ini akan dihapus dari sistem.`)) return;

    setDeletingId(p.id);
    setStatusMessage(null);

    try {
      const res = await fetch('/api/admin/media-partners/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: p.id }),
      });
      const data = await res.json();
      if (data.success) {
        setPartners(prev => prev.filter(item => item.id !== p.id));
        setStatusMessage({ type: 'success', text: `Mitra ${p.name} berhasil dihapus.` });
      } else {
        setStatusMessage({ type: 'error', text: data.error || 'Gagal menghapus mitra dari database.' });
      }
    } catch {
      setStatusMessage({ type: 'error', text: 'Terjadi kesalahan sistem saat menghapus mitra.' });
    } finally {
      setDeletingId(null);
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'SPONSOR':
        return { label: 'Official Sponsor', color: 'text-[#b0f032] border-[#b0f032]/30 bg-[#b0f032]/10' };
      case 'MEDIA_PARTNER':
        return { label: 'Media Partner', color: 'text-sky-400 border-sky-400/30 bg-sky-400/10' };
      case 'COMMUNITY_PARTNER':
        return { label: 'Community Partner', color: 'text-amber-400 border-amber-400/30 bg-amber-400/10' };
      default:
        return { label: type, color: 'text-slate-300 border-slate-700 bg-slate-800' };
    }
  };

  return (
    <div className="space-y-6">
      {statusMessage && (
        <div
          className={`p-4 rounded-[2px] text-xs flex items-center gap-3 transition-all ${
            statusMessage.type === 'success'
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
            Sponsor & Media Partner ({partners.length} Mitra)
          </h2>
          <p className="text-xs text-slate-400">
            Logo dan nama sponsor langsung ditampilkan di landing page peserta secara dinamis dari database Supabase.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="px-4 py-2.5 rounded-[2px] bg-[#b0f032] hover:bg-[#b6f638] text-[#233600] font-heading font-black text-sm uppercase tracking-wider flex items-center gap-2 shadow-[0_4px_16px_rgba(176,240,50,0.3)] transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          Tambah Mitra
        </button>
      </div>

      {partners.length === 0 ? (
        <div className="bg-[#111220] border border-[#282938] rounded-xl p-12 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-[#1d1e2d] text-[#b0f032] flex items-center justify-center mx-auto">
            <ImageIcon className="w-6 h-6" />
          </div>
          <h3 className="font-heading text-lg font-bold text-white uppercase">Belum Ada Sponsor / Mitra</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Tambahkan mitra resmi atau media partner pertama Anda agar logo mereka tampil di landing page.
          </p>
          <button
            type="button"
            onClick={handleOpenAdd}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#b0f032] text-[#233600] font-heading font-black text-xs uppercase tracking-wider rounded-[2px] mt-2"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" /> Tambah Mitra Baru
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {partners.map(p => {
            const typeInfo = getTypeLabel(p.type);

            return (
              <div
                key={p.id}
                className="bg-[#1d1e2d] border border-[#282938] rounded-xl p-5 space-y-4 relative group hover:border-[#b0f032]/60 transition-all shadow-md flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="h-24 bg-[#111220] rounded-[2px] border border-[#282938] flex items-center justify-center p-3 overflow-hidden relative">
                    {p.logo_url ? (
                      <img
                        src={p.logo_url}
                        alt={p.name}
                        className="max-h-full max-w-full object-contain filter drop-shadow"
                      />
                    ) : (
                      <span className="text-slate-600 text-xs italic">Tanpa Logo</span>
                    )}
                  </div>

                  <div>
                    <span className="font-heading font-bold text-white text-base block uppercase tracking-wider truncate">
                      {p.name}
                    </span>
                    <span
                      className={`inline-block px-2 py-0.5 rounded-[2px] text-[10px] font-bold uppercase font-label-caps border mt-1 ${typeInfo.color}`}
                    >
                      {typeInfo.label}
                    </span>
                  </div>

                  {p.website_url ? (
                    <a
                      href={p.website_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[#b0f032] hover:underline flex items-center gap-1 font-mono truncate"
                    >
                      <ExternalLink className="w-3 h-3 shrink-0" />
                      <span className="truncate">{p.website_url.replace(/^https?:\/\//, '')}</span>
                    </a>
                  ) : null}
                </div>

                <div className="pt-3 border-t border-[#282938] flex items-center justify-between text-xs">
                  <span
                    className={`px-2 py-0.5 rounded-[2px] text-[10px] font-bold uppercase font-label-caps ${
                      p.is_active
                        ? 'bg-[#b0f032]/10 text-[#b0f032] border border-[#b0f032]/30'
                        : 'bg-[#191a29] text-[#918f9c] border border-[#282938]'
                    }`}
                  >
                    {p.is_active ? 'Aktif' : 'Nonaktif'}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleDelete(p)}
                      disabled={deletingId === p.id}
                      className="p-1.5 rounded-[2px] bg-[#111220] hover:bg-rose-950 text-rose-400 hover:text-rose-300 border border-rose-900/40 transition-colors disabled:opacity-50"
                      title="Hapus Mitra"
                    >
                      {deletingId === p.id ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Trash2 className="w-3.5 h-3.5" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleOpenEdit(p)}
                      className="px-2.5 py-1.5 rounded-[2px] bg-[#111220] hover:bg-[#b0f032] text-white hover:text-[#233600] border border-[#282938] text-xs font-bold uppercase tracking-wider flex items-center gap-1 transition-colors font-label-caps"
                    >
                      <Edit2 className="w-3 h-3" />
                      Edit
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal Form */}
      {modalOpen && editingPartner && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0c1322] border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-5 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white font-heading uppercase">
                {editingPartner.id ? 'Edit Mitra' : 'Tambah Mitra Baru'}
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
                <label className="block font-semibold text-slate-200 mb-1">Nama Mitra / Perusahaan</label>
                <input
                  type="text"
                  required
                  value={editingPartner.name || ''}
                  onChange={e => setEditingPartner({ ...editingPartner, name: e.target.value })}
                  placeholder="Contoh: Pocari Sweat"
                  className="form-input-field font-semibold"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-200 mb-1">Kategori Kemitraan</label>
                <select
                  value={editingPartner.type || 'SPONSOR'}
                  onChange={e =>
                    setEditingPartner({
                      ...editingPartner,
                      type: e.target.value as 'SPONSOR' | 'MEDIA_PARTNER' | 'COMMUNITY_PARTNER',
                    })
                  }
                  className="form-input-field"
                >
                  <option value="SPONSOR">Official Sponsor</option>
                  <option value="MEDIA_PARTNER">Media Partner</option>
                  <option value="COMMUNITY_PARTNER">Community Partner</option>
                </select>
              </div>

              {/* Upload Logo File or URL */}
              <div className="space-y-2">
                <label className="block font-semibold text-slate-200">Logo Sponsor</label>

                <div className="flex gap-2">
                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/png,image/jpeg,image/webp,image/svg+xml"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploadingLogo}
                    className="px-3 py-2 bg-[#191a29] hover:bg-[#282938] text-white border border-[#282938] rounded-[2px] font-bold flex items-center gap-2 text-xs transition-colors shrink-0 disabled:opacity-50"
                  >
                    {uploadingLogo ? <Loader2 className="w-3.5 h-3.5 animate-spin text-[#b0f032]" /> : <Upload className="w-3.5 h-3.5 text-[#b0f032]" />}
                    {uploadingLogo ? 'Mengompres & Mengunggah...' : 'Pilih File Logo'}
                  </button>
                  <span className="text-[11px] text-slate-400 flex items-center">Auto-konversi WebP & Kompres otomatis</span>
                </div>

                <div>
                  <span className="text-[11px] text-[#918f9c] block mb-1">Atau masukkan URL Logo langsung:</span>
                  <input
                    type="url"
                    required
                    value={editingPartner.logo_url || ''}
                    onChange={e => setEditingPartner({ ...editingPartner, logo_url: e.target.value })}
                    placeholder="https://.../logo.png"
                    className="form-input-field font-mono text-[11px]"
                  />
                </div>

                {editingPartner.logo_url && (
                  <div className="p-3 bg-[#111220] border border-[#282938] rounded-[2px] flex items-center gap-3">
                    <div className="w-16 h-12 bg-slate-900 border border-slate-800 rounded flex items-center justify-center p-1 overflow-hidden shrink-0">
                      <img src={editingPartner.logo_url} alt="Preview" className="max-h-full max-w-full object-contain" />
                    </div>
                    <span className="text-[11px] text-[#b0f032] font-semibold">Preview logo aktif</span>
                  </div>
                )}
              </div>

              <div>
                <label className="block font-semibold text-slate-200 mb-1">URL Website / Profil Sosmed</label>
                <input
                  type="url"
                  value={editingPartner.website_url || ''}
                  onChange={e => setEditingPartner({ ...editingPartner, website_url: e.target.value })}
                  placeholder="https://pocarisweat.id"
                  className="form-input-field font-mono text-[11px]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-200 mb-1">Urutan Tampil (Sort Order)</label>
                <input
                  type="number"
                  min={1}
                  value={editingPartner.sort_order || 1}
                  onChange={e => setEditingPartner({ ...editingPartner, sort_order: Number(e.target.value) })}
                  className="form-input-field font-mono"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={editingPartner.is_active ?? true}
                    onChange={e => setEditingPartner({ ...editingPartner, is_active: e.target.checked })}
                    className="w-4 h-4 rounded-[2px] text-[#b0f032] bg-[#111220] border-[#333443] focus:ring-[#b0f032]"
                  />
                  <span className="text-white font-semibold">Tampilkan Logo di Beranda (Landing Page)</span>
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
                  disabled={saving || uploadingLogo}
                  className="px-5 py-2.5 rounded-[2px] bg-[#b0f032] hover:bg-[#b6f638] text-[#233600] font-heading font-black text-xs uppercase tracking-wider flex items-center gap-1.5 disabled:opacity-50 shadow-[0_4px_16px_rgba(176,240,50,0.3)] transition-all"
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                  Simpan Mitra
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
