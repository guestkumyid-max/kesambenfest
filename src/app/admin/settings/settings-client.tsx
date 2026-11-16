'use client';

import { useState } from 'react';
import { Settings, Save, CheckCircle2, AlertCircle, Loader2, Plus, Trash2, Upload, Image as ImageIcon, Lock, KeyRound, ShieldCheck } from 'lucide-react';
import { EventInfo } from '@/lib/types';

interface SettingsClientProps {
  initialEvent: EventInfo;
}

const formatForDateTimeLocal = (isoString?: string): string => {
  if (!isoString) return '';
  const d = new Date(isoString);
  if (isNaN(d.getTime())) return '';
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const parts = formatter.formatToParts(d);
  const get = (type: string) => parts.find(p => p.type === type)?.value || '';
  const hour = get('hour') === '24' ? '00' : get('hour');
  return `${get('year')}-${get('month')}-${get('day')}T${hour}:${get('minute')}`;
};

const normalizeEvent = (ev: EventInfo | null | undefined): EventInfo => ({
  id: ev?.id || '',
  name: ev?.name || '',
  slug: ev?.slug || '',
  tagline: ev?.tagline || '',
  description: ev?.description || '',
  logo_url: ev?.logo_url || '',
  banner_url: ev?.banner_url || '',
  event_date: ev?.event_date || '',
  event_time: ev?.event_time || '',
  event_location: ev?.event_location || '',
  event_address: ev?.event_address || '',
  maps_url: ev?.maps_url || '',
  whatsapp_number: ev?.whatsapp_number || '',
  contact_email: ev?.contact_email || '',
  instagram_url: ev?.instagram_url || '',
  route_info: ev?.route_info || '',
  regulations: ev?.regulations || '',
  faq: Array.isArray(ev?.faq)
    ? ev.faq.map(item => ({ question: item?.question || '', answer: item?.answer || '' }))
    : [],
  payment_expiry_hours: ev?.payment_expiry_hours || 24,
  registration_status: ev?.registration_status || 'OPEN',
});

export function SettingsClient({ initialEvent }: SettingsClientProps) {
  const [eventData, setEventData] = useState<EventInfo>(() => normalizeEvent(initialEvent));
  const [saving, setSaving] = useState(false);
  const [uploadingBanner, setUploadingBanner] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Admin Password Change State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [changingPassword, setChangingPassword] = useState(false);
  const [passwordMsg, setPasswordMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      setPasswordMsg({ type: 'error', text: 'Kata sandi baru minimal harus 8 karakter demi keamanan.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordMsg({ type: 'error', text: 'Konfirmasi kata sandi baru tidak cocok.' });
      return;
    }
    setChangingPassword(true);
    setPasswordMsg(null);

    try {
      const res = await fetch('/api/admin/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setPasswordMsg({ type: 'success', text: data.message || 'Kata sandi berhasil diperbarui!' });
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      } else {
        setPasswordMsg({ type: 'error', text: data.error || 'Gagal memperbarui kata sandi.' });
      }
    } catch {
      setPasswordMsg({ type: 'error', text: 'Terjadi kesalahan sistem saat memperbarui kata sandi.' });
    } finally {
      setChangingPassword(false);
    }
  };

  const handleFileUpload = async (file: File, folder: 'banners' | 'logos') => {
    const isBanner = folder === 'banners';
    if (isBanner) setUploadingBanner(true);
    else setUploadingLogo(true);
    setStatusMessage(null);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('folder', folder);

      const res = await fetch('/api/admin/settings/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (data.success && data.url) {
        if (isBanner) {
          setEventData(prev => ({ ...prev, banner_url: data.url }));
        } else {
          setEventData(prev => ({ ...prev, logo_url: data.url }));
        }
        setStatusMessage({
          type: 'success',
          text: `Gambar ${isBanner ? 'banner' : 'logo'} berhasil diunggah & dikonversi ke WebP!`,
        });
      } else {
        setStatusMessage({ type: 'error', text: data.error || 'Gagal mengunggah gambar.' });
      }
    } catch {
      setStatusMessage({ type: 'error', text: 'Terjadi kesalahan sistem saat mengunggah gambar.' });
    } finally {
      if (isBanner) setUploadingBanner(false);
      else setUploadingLogo(false);
    }
  };

  const handleFaqChange = (index: number, field: 'question' | 'answer', value: string) => {
    const copy = [...(eventData.faq || [])];
    copy[index] = { ...copy[index], [field]: value };
    setEventData({ ...eventData, faq: copy });
  };

  const handleAddFaq = () => {
    setEventData({
      ...eventData,
      faq: [...(eventData.faq || []), { question: 'Pertanyaan baru?', answer: 'Jawaban...' }],
    });
  };

  const handleRemoveFaq = (index: number) => {
    const copy = [...(eventData.faq || [])].filter((_, i) => i !== index);
    setEventData({ ...eventData, faq: copy });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMessage(null);

    try {
      const res = await fetch('/api/admin/settings/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(eventData),
      });
      const data = await res.json();
      if (data.success && data.event) {
        setEventData(normalizeEvent(data.event));
        setStatusMessage({ type: 'success', text: 'Pengaturan event berhasil disimpan dan diperbarui di landing page!' });
      } else {
        setStatusMessage({ type: 'error', text: data.error || 'Gagal menyimpan pengaturan.' });
      }
    } catch {
      setStatusMessage({ type: 'error', text: 'Terjadi kesalahan sistem saat menyimpan.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-8 max-w-4xl">
      {statusMessage && (
        <div
          className={`p-4 rounded-[2px] text-xs flex items-center gap-3 ${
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

      {/* Bagian 1: Identitas & Tanggal */}
      <div className="form-section-container space-y-5 text-xs">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider font-heading pb-3 border-b border-slate-800">
          Identitas Utama Event
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block font-semibold text-slate-200 mb-1">Nama Resmi Event</label>
            <input
              type="text"
              required
              value={eventData.name || ''}
              onChange={e => setEventData({ ...eventData, name: e.target.value })}
              className="form-input-field"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block font-semibold text-slate-200 mb-1">Tagline Event</label>
            <input
              type="text"
              value={eventData.tagline || ''}
              onChange={e => setEventData({ ...eventData, tagline: e.target.value })}
              className="form-input-field"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block font-semibold text-slate-200 mb-1">Deskripsi Singkat / Manifesto Event</label>
            <textarea
              rows={2}
              value={eventData.description || ''}
              onChange={e => setEventData({ ...eventData, description: e.target.value })}
              placeholder="Deskripsi singkat yang tampil di section manifesto lomba..."
              className="form-input-field"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-200 mb-1">Tanggal Pelaksanaan</label>
            <input
              type="datetime-local"
              value={formatForDateTimeLocal(eventData.event_date)}
              onChange={e => {
                if (e.target.value) {
                  const val = e.target.value;
                  const isoWib = val.length === 16 ? `${val}:00+07:00` : `${val}+07:00`;
                  const d = new Date(isoWib);
                  if (!isNaN(d.getTime())) {
                    setEventData({ ...eventData, event_date: d.toISOString() });
                  }
                }
              }}
              className="form-input-field"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-200 mb-1">Jam Pelaksanaan (Teks Tampil)</label>
            <input
              type="text"
              value={eventData.event_time || ''}
              onChange={e => setEventData({ ...eventData, event_time: e.target.value })}
              placeholder="Contoh: 05:30 WIB"
              className="form-input-field"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-200 mb-1">Batas Waktu Pembayaran (Jam)</label>
            <input
              type="number"
              min={1}
              value={eventData.payment_expiry_hours || 24}
              onChange={e => setEventData({ ...eventData, payment_expiry_hours: Number(e.target.value) })}
              className="form-input-field font-mono"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-200 mb-1">Status Pendaftaran</label>
            <select
              value={eventData.registration_status || 'OPEN'}
              onChange={e =>
                setEventData({ ...eventData, registration_status: e.target.value as 'OPEN' | 'CLOSED' | 'SOLD_OUT' })
              }
              className="form-input-field"
            >
              <option value="OPEN">Pendaftaran DIBUKA (OPEN)</option>
              <option value="CLOSED">Pendaftaran DITUTUP (CLOSED)</option>
              <option value="SOLD_OUT">Tiket HABIS (SOLD OUT)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Bagian 2: Kontak & Media Sosial */}
      <div className="form-section-container space-y-5 text-xs">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider font-heading pb-3 border-b border-slate-800">
          Kontak Panitia & Notifikasi WhatsApp
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block font-semibold text-slate-200 mb-1">Nomor WhatsApp Panitia (Format 628...)</label>
            <input
              type="text"
              required
              value={eventData.whatsapp_number || ''}
              onChange={e => setEventData({ ...eventData, whatsapp_number: e.target.value })}
              className="form-input-field"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-200 mb-1">Email Resmi Panitia</label>
            <input
              type="email"
              required
              value={eventData.contact_email || ''}
              onChange={e => setEventData({ ...eventData, contact_email: e.target.value })}
              className="form-input-field"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-200 mb-1">URL Instagram</label>
            <input
              type="url"
              value={eventData.instagram_url || ''}
              onChange={e => setEventData({ ...eventData, instagram_url: e.target.value })}
              placeholder="https://instagram.com/..."
              className="form-input-field"
            />
          </div>
        </div>
      </div>

      {/* Bagian 3: Lokasi & Rute */}
      <div className="form-section-container space-y-5 text-xs">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider font-heading pb-3 border-b border-slate-800">
          Lokasi & Rute Perlombaan
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block font-semibold text-slate-200 mb-1">Nama Tempat / Venue</label>
            <input
              type="text"
              value={eventData.event_location || ''}
              onChange={e => setEventData({ ...eventData, event_location: e.target.value })}
              className="form-input-field"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-200 mb-1">Alamat Lengkap</label>
            <input
              type="text"
              value={eventData.event_address || ''}
              onChange={e => setEventData({ ...eventData, event_address: e.target.value })}
              className="form-input-field"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-200 mb-1">URL Google Maps</label>
            <input
              type="url"
              value={eventData.maps_url || ''}
              onChange={e => setEventData({ ...eventData, maps_url: e.target.value })}
              className="form-input-field"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-200 mb-1">Informasi Rute & Fasilitas Lintasan</label>
            <textarea
              rows={3}
              value={eventData.route_info || ''}
              onChange={e => setEventData({ ...eventData, route_info: e.target.value })}
              className="form-input-field"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-200 mb-1">Peraturan Resmi Perlombaan</label>
            <textarea
              rows={4}
              value={eventData.regulations || ''}
              onChange={e => setEventData({ ...eventData, regulations: e.target.value })}
              className="form-input-field font-mono"
            />
          </div>
        </div>
      </div>

      {/* Bagian 4: Visual Header & Logo */}
      <div className="form-section-container space-y-6 text-xs">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider font-heading pb-3 border-b border-slate-800">
          Logo & Visual Banner Hero
        </h3>

        {/* Logo Event */}
        <div className="space-y-2">
          <label className="block font-semibold text-slate-200">Logo Event (Tampil di Navbar / Header)</label>
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            <input
              type="url"
              value={eventData.logo_url || ''}
              onChange={e => setEventData({ ...eventData, logo_url: e.target.value })}
              placeholder="https://... atau unggah file logo langsung"
              className="form-input-field flex-1"
            />
            <label className="cursor-pointer px-4 py-2.5 rounded-[2px] bg-[#1d1e2d] hover:bg-[#b0f032] text-slate-200 hover:text-[#233600] border border-[#282938] hover:border-[#b0f032] flex items-center gap-2 font-bold uppercase tracking-wider text-xs font-label-caps transition-colors shrink-0">
              {uploadingLogo ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
              {uploadingLogo ? 'Mengunggah...' : 'Unggah Logo'}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                disabled={uploadingLogo}
                onChange={e => {
                  const f = e.target.files?.[0];
                  if (f) handleFileUpload(f, 'logos');
                }}
              />
            </label>
          </div>
          {eventData.logo_url && (
            <div className="h-16 w-48 rounded-lg overflow-hidden border border-[#282938] bg-white p-2 flex items-center justify-center">
              <img src={eventData.logo_url} alt="Logo Preview" className="max-h-full max-w-full object-contain" />
            </div>
          )}
        </div>

        {/* Hero Banner Event */}
        <div className="space-y-2 pt-4 border-t border-slate-800/80">
          <label className="block font-semibold text-slate-200">Gambar Hero Banner (Visual Pelari / Hero Header)</label>
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            <input
              type="url"
              value={eventData.banner_url || ''}
              onChange={e => setEventData({ ...eventData, banner_url: e.target.value })}
              placeholder="https://... atau unggah file banner langsung"
              className="form-input-field flex-1"
            />
            <label className="cursor-pointer px-4 py-2.5 rounded-[2px] bg-[#1d1e2d] hover:bg-[#b0f032] text-slate-200 hover:text-[#233600] border border-[#282938] hover:border-[#b0f032] flex items-center gap-2 font-bold uppercase tracking-wider text-xs font-label-caps transition-colors shrink-0">
              {uploadingBanner ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
              {uploadingBanner ? 'Mengunggah...' : 'Unggah Banner'}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                disabled={uploadingBanner}
                onChange={e => {
                  const f = e.target.files?.[0];
                  if (f) handleFileUpload(f, 'banners');
                }}
              />
            </label>
          </div>
          {eventData.banner_url && (
            <div className="h-44 rounded-xl overflow-hidden border border-slate-800 bg-[#0c0d1b] relative flex items-center justify-center">
              <img src={eventData.banner_url} alt="Banner Preview" className="w-full h-full object-contain object-bottom" />
            </div>
          )}
        </div>
      </div>

      {/* Bagian 5: FAQ Editor */}
      <div className="form-section-container space-y-4 text-xs">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider font-heading">
            Tanya Jawab (FAQ)
          </h3>
          <button
            type="button"
            onClick={handleAddFaq}
            className="px-3 py-1.5 rounded-[2px] bg-[#111220] hover:bg-[#b0f032] text-white hover:text-[#233600] border border-[#282938] flex items-center gap-1.5 font-bold uppercase tracking-wider text-xs font-label-caps transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Tambah Pertanyaan
          </button>
        </div>

        <div className="space-y-4">
          {(eventData.faq || []).map((item, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-[#111220] border border-[#282938] space-y-3 relative">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#b0f032] font-mono">FAQ #{idx + 1}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveFaq(idx)}
                  className="text-rose-400 hover:text-rose-300 text-xs flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Hapus
                </button>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Pertanyaan</label>
                <input
                  type="text"
                  value={item.question || ''}
                  onChange={e => handleFaqChange(idx, 'question', e.target.value)}
                  className="form-input-field"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Jawaban</label>
                <textarea
                  rows={2}
                  value={item.answer || ''}
                  onChange={e => handleFaqChange(idx, 'answer', e.target.value)}
                  className="form-input-field"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bagian 6: Keamanan & Kata Sandi Akun Admin */}
      <div className="form-section-container space-y-4 text-xs">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-heading flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#b0f032]" />
              Keamanan & Ganti Kata Sandi Admin
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Ubah kata sandi akun panitia secara berkala demi mencegah akses tidak sah dan upaya peretasan.
            </p>
          </div>
        </div>

        {passwordMsg && (
          <div
            className={`p-3.5 rounded-lg border text-xs flex items-center gap-2.5 ${
              passwordMsg.type === 'success'
                ? 'bg-[#b0f032]/10 border-[#b0f032]/30 text-[#b0f032]'
                : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
            }`}
          >
            {passwordMsg.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-[#b0f032] shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            )}
            <span>{passwordMsg.text}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block font-semibold text-slate-200 mb-1">Kata Sandi Saat Ini (Lama)</label>
            <input
              type="password"
              value={currentPassword}
              onChange={e => setCurrentPassword(e.target.value)}
              placeholder="••••••••"
              className="form-input-field"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-200 mb-1">Kata Sandi Baru (Min. 8 Karakter)</label>
            <input
              type="password"
              value={newPassword}
              onChange={e => setNewPassword(e.target.value)}
              placeholder="••••••••"
              className="form-input-field"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-200 mb-1">Konfirmasi Kata Sandi Baru</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className="form-input-field"
            />
          </div>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={handleChangePassword}
            disabled={changingPassword || !currentPassword || !newPassword || !confirmPassword}
            className="px-5 py-2.5 bg-[#1d1e2d] hover:bg-[#b0f032] text-white hover:text-[#233600] border border-[#282938] hover:border-[#b0f032] font-bold text-xs uppercase tracking-wider rounded-[2px] font-label-caps flex items-center gap-2 transition-all disabled:opacity-40 cursor-pointer"
          >
            {changingPassword ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <KeyRound className="w-3.5 h-3.5" />}
            {changingPassword ? 'Memperbarui Kata Sandi...' : 'Perbarui Kata Sandi'}
          </button>
        </div>
      </div>

      {/* Save Button */}
      <div className="sticky bottom-6 z-30">
        <button
          type="submit"
          disabled={saving || uploadingBanner || uploadingLogo}
          className="w-full py-4 bg-[#b0f032] hover:bg-[#b6f638] text-[#233600] font-black text-sm uppercase tracking-wider rounded-[2px] shadow-[0_4px_24px_rgba(176,240,50,0.3)] font-heading flex items-center justify-center gap-2 transition-all disabled:opacity-50"
        >
          {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
          SIMPAN SELURUH PENGATURAN EVENT
        </button>
      </div>
    </form>
  );
}
