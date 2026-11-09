'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Ticket,
  User,
  Users,
  Mail,
  Phone,
  Shield,
  CreditCard,
  Plus,
  Trash2,
  Tag,
  AlertCircle,
  Loader2,
  CheckCircle,
  Calendar,
  HeartHandshake,
} from 'lucide-react';
import { TicketPackage, JerseySize, IdentityType, BloodType } from '@/lib/types';
import { formatRupiah } from '@/lib/utils';

interface RegistrationFormProps {
  packageData: TicketPackage;
}

interface ParticipantFormData {
  fullName: string;
  bibName: string;
  categoryVariant: string;
  birthDate: string;
  gender: 'L' | 'P';
  identityType: IdentityType;
  identityNumber: string;
  email: string;
  whatsapp: string;
  jerseySize: JerseySize;
  bloodType: BloodType | 'TIDAK_TAHU';
  community: string;
  emergencyName: string;
  emergencyRelation: string;
  emergencyPhone: string;
}

export function RegistrationForm({ packageData }: RegistrationFormProps) {
  const router = useRouter();

  // PIC Data
  const [picName, setPicName] = useState('');
  const [picEmail, setPicEmail] = useState('');
  const [picWhatsapp, setPicWhatsapp] = useState('');

  // Participants array initialized with required count
  const initialParticipants: ParticipantFormData[] = Array.from(
    { length: packageData.participant_count },
    (_, i) => ({
      fullName: '',
      bibName: '',
      categoryVariant: `${packageData.name} - Peserta ${i + 1}`,
      birthDate: '',
      gender: 'L',
      identityType: 'KTP',
      identityNumber: '',
      email: '',
      whatsapp: '',
      jerseySize: 'L',
      bloodType: 'TIDAK_TAHU',
      community: '',
      emergencyName: '',
      emergencyRelation: '',
      emergencyPhone: '',
    })
  );

  const [participants, setParticipants] = useState<ParticipantFormData[]>(initialParticipants);

  // Voucher
  const [voucherInput, setVoucherInput] = useState('');
  const [appliedVoucher, setAppliedVoucher] = useState<{
    code: string;
    discount: number;
    message: string;
  } | null>(null);
  const [voucherLoading, setVoucherLoading] = useState(false);
  const [voucherError, setVoucherError] = useState('');

  // Agreement & State
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Pricing calculations
  const subtotal = packageData.price;
  const discount = appliedVoucher ? appliedVoucher.discount : 0;
  const totalAmount = Math.max(0, subtotal - discount);

  // Handle participant change
  const handleParticipantChange = (index: number, field: keyof ParticipantFormData, value: string) => {
    setParticipants(prev => {
      const copy = [...prev];
      copy[index] = { ...copy[index], [field]: value };
      return copy;
    });
  };

  // Add participant up to package participant_count
  const handleAddParticipant = () => {
    if (participants.length >= packageData.participant_count) return;
    setParticipants(prev => [
      ...prev,
      {
        fullName: '',
        bibName: '',
        categoryVariant: `${packageData.name} - Peserta ${prev.length + 1}`,
        birthDate: '',
        gender: 'L',
        identityType: 'KTP',
        identityNumber: '',
        email: '',
        whatsapp: '',
        jerseySize: 'L',
        bloodType: 'TIDAK_TAHU',
        community: '',
        emergencyName: '',
        emergencyRelation: '',
        emergencyPhone: '',
      },
    ]);
  };

  // Remove participant if greater than 1 and still valid
  const handleRemoveParticipant = (index: number) => {
    if (participants.length <= 1) return;
    setParticipants(prev => prev.filter((_, i) => i !== index));
  };

  // Voucher Apply
  const handleApplyVoucher = async () => {
    if (!voucherInput.trim()) return;
    setVoucherLoading(true);
    setVoucherError('');
    try {
      const res = await fetch('/api/voucher/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: voucherInput, packageId: packageData.id }),
      });
      const data = await res.json();
      if (data.valid) {
        setAppliedVoucher({
          code: voucherInput.toUpperCase(),
          discount: data.discount,
          message: data.message,
        });
        setVoucherError('');
      } else {
        setAppliedVoucher(null);
        setVoucherError(data.message || 'Kode voucher tidak valid.');
      }
    } catch {
      setVoucherError('Gagal memvalidasi voucher.');
    } finally {
      setVoucherLoading(false);
    }
  };

  // Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    if (!termsAccepted) {
      setSubmitError('Anda wajib mencentang persetujuan syarat, ketentuan, dan regulasi perlombaan.');
      return;
    }

    // Client-side quick check
    if (!picName || !picEmail || !picWhatsapp) {
      setSubmitError('Data Penanggung Jawab Pembayaran (PIC) wajib diisi lengkap.');
      return;
    }

    for (let i = 0; i < participants.length; i++) {
      const p = participants[i];
      const pEmail = p.email?.trim() || picEmail?.trim();
      if (!p.fullName || !p.birthDate || !p.identityNumber || !pEmail || !p.emergencyName || !p.emergencyPhone) {
        setSubmitError(`Harap lengkapi semua field wajib pada Peserta ke-${i + 1}.`);
        return;
      }
    }

    setSubmitting(true);

    try {
      const payload = {
        packageId: packageData.id,
        picName,
        picEmail,
        picWhatsapp,
        voucherCode: appliedVoucher?.code,
        termsAccepted: true,
        participants: participants.map(p => ({
          ...p,
          bibName: (p.bibName || p.fullName).trim().slice(0, 16).toUpperCase(),
          email: p.email || picEmail, // default to PIC email if empty
        })),
      };

      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const resData = await res.json();

      if (!res.ok || !resData.success) {
        setSubmitError(resData.error || 'Terjadi kesalahan saat pendaftaran.');
        setSubmitting(false);
        return;
      }

      // Redirect to payment page
      router.push(resData.paymentUrl);
    } catch {
      setSubmitError('Koneksi bermasalah. Silakan periksa jaringan Anda dan coba lagi.');
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* ===================================================================== */}
      {/* BAGIAN 1: INFORMASI PAKET TERPILIH */}
      {/* ===================================================================== */}
      <div className="form-section-container border-[#b0f032]/40">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[#282938]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[2px] bg-[#b0f032]/10 border border-[#b0f032]/40 flex items-center justify-center text-[#b0f032]">
              <Ticket className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <div className="text-xs text-[#918f9c] uppercase tracking-wider font-semibold font-label-caps">
                Kategori Tiket Terpilih
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white font-heading uppercase">{packageData.name}</h2>
            </div>
          </div>
          <div className="text-left sm:text-right">
            <div className="text-xs text-[#918f9c] uppercase font-semibold font-label-caps">Harga Paket</div>
            <div className="text-3xl font-black text-[#b0f032] font-heading">
              {formatRupiah(packageData.price)}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 text-xs text-[#c7c5d3]">
          <div>
            <span className="text-[#918f9c] block font-medium">Kapasitas Peserta:</span>
            <span className="font-bold text-white text-sm">{packageData.participant_count} Orang</span>
          </div>
          <div>
            <span className="text-[#918f9c] block font-medium">Batas Usia Minimal:</span>
            <span className="font-bold text-white text-sm">{packageData.min_age} Tahun</span>
          </div>
          <div>
            <span className="text-[#918f9c] block font-medium">Format Pendaftaran:</span>
            <span className="font-bold text-[#b0f032] text-sm">
              {packageData.participant_count === 1 ? 'Individu' : `Regu (${packageData.participant_count} Peserta)`}
            </span>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* BAGIAN 2: DATA PENANGGUNG JAWAB PEMBAYARAN (PIC / BILLING) */}
      {/* ===================================================================== */}
      <div className="form-section-container">
        <div className="flex items-center gap-2.5 pb-4 border-b border-[#282938] mb-6">
          <User className="w-5 h-5 text-[#b0f032]" />
          <h3 className="text-lg font-bold text-white font-heading uppercase tracking-wide">
            Data Penanggung Jawab Pembayaran (PIC / Billing)
          </h3>
        </div>
        <p className="text-xs text-[#c7c5d3] mb-6">
          Email dan nomor WhatsApp PIC akan digunakan untuk menerima instruksi transfer, verifikasi pembayaran, serta notifikasi resmi event.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div>
            <label className="block text-xs font-semibold text-slate-200 mb-2">
              Nama Lengkap PIC <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              required
              value={picName}
              onChange={e => setPicName(e.target.value)}
              placeholder="Contoh: Rezal Nur Syaifudin"
              className="form-input-field"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-200 mb-2">
              Email Aktif PIC <span className="text-rose-400">*</span>
            </label>
            <input
              type="email"
              required
              value={picEmail}
              onChange={e => setPicEmail(e.target.value)}
              placeholder="nama@email.com"
              className="form-input-field"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-200 mb-2">
              Nomor WhatsApp PIC <span className="text-rose-400">*</span>
            </label>
            <input
              type="tel"
              required
              value={picWhatsapp}
              onChange={e => setPicWhatsapp(e.target.value)}
              placeholder="081234567890"
              className="form-input-field"
            />
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* BAGIAN 3 & 4: DATA PESERTA (DYNAMIC FORM ACCORDING TO PACKAGE) */}
      {/* ===================================================================== */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Users className="w-5 h-5 text-sky-400" />
            <h3 className="text-lg font-bold text-white font-heading uppercase tracking-wide">
              Data Peserta Lari ({participants.length} dari {packageData.participant_count} Peserta)
            </h3>
          </div>

          {participants.length < packageData.participant_count && (
            <button
              type="button"
              onClick={handleAddParticipant}
              className="px-3.5 py-1.5 rounded-[2px] bg-[#b0f032]/10 hover:bg-[#b0f032]/20 border border-[#b0f032]/40 text-[#b0f032] font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Tambah Peserta
            </button>
          )}
        </div>

        {participants.map((participant, index) => (
          <div
            key={index}
            className="form-section-container relative border-[#282938] hover:border-[#b0f032]/40 transition-all space-y-6"
          >
            {/* Participant Card Header */}
            <div className="flex items-center justify-between pb-3 border-b border-[#282938]">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-[2px] bg-[#b0f032] text-[#233600] text-xs font-black flex items-center justify-center font-heading">
                  {index + 1}
                </span>
                <h4 className="font-bold text-white text-sm sm:text-base font-heading uppercase tracking-wide">
                  Peserta #{index + 1}
                  {participant.fullName ? ` — ${participant.fullName}` : ''}
                </h4>
              </div>

              {participants.length > packageData.participant_count && (
                <button
                  type="button"
                  onClick={() => handleRemoveParticipant(index)}
                  className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1"
                >
                  <Trash2 className="w-4 h-4" />
                  Hapus
                </button>
              )}
            </div>

            {/* Field Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Full Name */}
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-200 mb-2">
                  Nama Lengkap Peserta (Sesuai KTP/Identitas) <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={participant.fullName}
                  onChange={e => {
                    const val = e.target.value;
                    handleParticipantChange(index, 'fullName', val);
                    // Auto-fill BIB name if user hasn't explicitly customized it
                    if (!participant.bibName || participant.bibName === participant.fullName.slice(0, 16).toUpperCase()) {
                      handleParticipantChange(index, 'bibName', val.slice(0, 16).toUpperCase());
                    }
                  }}
                  placeholder="Nama Lengkap Sesuai KTP"
                  className="form-input-field"
                />
              </div>

              {/* BIB Name (Nama di Nomor Dada) */}
              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-2 flex items-center justify-between">
                  <span>
                    Nama di BIB (Nomor Dada) <span className="text-rose-400">*</span>
                  </span>
                  <span className="text-[#b0f032] font-mono text-[10px]">Maks. 16 Huruf</span>
                </label>
                <input
                  type="text"
                  required
                  maxLength={16}
                  value={participant.bibName}
                  onChange={e => handleParticipantChange(index, 'bibName', e.target.value.toUpperCase())}
                  placeholder="CONTOH: REZAL"
                  className="form-input-field font-mono font-bold uppercase tracking-wider text-[#b0f032]"
                />
                <span className="text-[10px] text-[#918f9c] block mt-1">
                  Nama yang akan dicetak di nomor dada fisik.
                </span>
              </div>

              {/* Gender */}
              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-2">
                  Jenis Kelamin <span className="text-rose-400">*</span>
                </label>
                <select
                  value={participant.gender}
                  onChange={e => handleParticipantChange(index, 'gender', e.target.value as 'L' | 'P')}
                  className="form-input-field"
                >
                  <option value="L">Laki-laki</option>
                  <option value="P">Perempuan</option>
                </select>
              </div>

              {/* Birth Date */}
              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-2">
                  Tanggal Lahir <span className="text-rose-400">*</span>
                </label>
                <input
                  type="date"
                  required
                  value={participant.birthDate}
                  onChange={e => handleParticipantChange(index, 'birthDate', e.target.value)}
                  className="form-input-field"
                />
              </div>

              {/* Identity Type */}
              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-2">
                  Jenis Identitas <span className="text-rose-400">*</span>
                </label>
                <select
                  value={participant.identityType}
                  onChange={e => handleParticipantChange(index, 'identityType', e.target.value as IdentityType)}
                  className="form-input-field"
                >
                  <option value="KTP">KTP</option>
                  <option value="Kartu Pelajar">Kartu Pelajar (Anak/Remaja)</option>
                  <option value="SIM">SIM</option>
                  <option value="Paspor">Paspor</option>
                </select>
              </div>

              {/* Identity Number */}
              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-2">
                  Nomor Identitas (NIK/No Kartu) <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={participant.identityNumber}
                  onChange={e => handleParticipantChange(index, 'identityNumber', e.target.value)}
                  placeholder="Nomor identitas unik"
                  className="form-input-field"
                />
              </div>

              {/* Participant Email */}
              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-2">
                  Email Peserta <span className="text-rose-400">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={participant.email}
                  onChange={e => handleParticipantChange(index, 'email', e.target.value)}
                  placeholder="email.peserta@example.com"
                  className="form-input-field"
                />
              </div>

              {/* Participant Phone */}
              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-2">
                  Nomor WhatsApp Peserta
                </label>
                <input
                  type="tel"
                  value={participant.whatsapp}
                  onChange={e => handleParticipantChange(index, 'whatsapp', e.target.value)}
                  placeholder="08xxxxxxxxxx"
                  className="form-input-field"
                />
              </div>

              {/* Jersey Size */}
              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-2">
                  Ukuran Jersey <span className="text-rose-400">*</span>
                </label>
                <select
                  value={participant.jerseySize}
                  onChange={e => handleParticipantChange(index, 'jerseySize', e.target.value as JerseySize)}
                  className="form-input-field"
                >
                  <option value="XS">XS (Lebar 44cm, Panjang 64cm)</option>
                  <option value="S">S (Lebar 47cm, Panjang 67cm)</option>
                  <option value="M">M (Lebar 50cm, Panjang 70cm)</option>
                  <option value="L">L (Lebar 53cm, Panjang 73cm)</option>
                  <option value="XL">XL (Lebar 56cm, Panjang 75cm)</option>
                  <option value="XXL">XXL (Lebar 59cm, Panjang 77cm)</option>
                  <option value="3XL">3XL (Lebar 62cm, Panjang 80cm)</option>
                </select>
              </div>

              {/* Blood Type */}
              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-2">
                  Golongan Darah
                </label>
                <select
                  value={participant.bloodType}
                  onChange={e => handleParticipantChange(index, 'bloodType', e.target.value as BloodType)}
                  className="form-input-field"
                >
                  <option value="TIDAK_TAHU">- Pilih Golongan Darah -</option>
                  <option value="A">A</option>
                  <option value="B">B</option>
                  <option value="AB">AB</option>
                  <option value="O">O</option>
                </select>
              </div>

              {/* Community */}
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-200 mb-2">
                  Nama Komunitas / Running Club (Opsional)
                </label>
                <input
                  type="text"
                  value={participant.community}
                  onChange={e => handleParticipantChange(index, 'community', e.target.value)}
                  placeholder="Contoh: Jakarta Striders, Bintaro Runners"
                  className="form-input-field"
                />
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="pt-4 border-t border-slate-800/80">
              <div className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <HeartHandshake className="w-4 h-4 text-emerald-400" />
                Kontak Darurat Peserta #{index + 1}:
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Nama Kontak Darurat <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={participant.emergencyName}
                    onChange={e => handleParticipantChange(index, 'emergencyName', e.target.value)}
                    placeholder="Nama Kerabat/Keluarga"
                    className="form-input-field"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Hubungan / Relasi <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={participant.emergencyRelation}
                    onChange={e => handleParticipantChange(index, 'emergencyRelation', e.target.value)}
                    placeholder="Contoh: Orang Tua, Pasangan, Saudara"
                    className="form-input-field"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Nomor HP / WhatsApp Darurat <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={participant.emergencyPhone}
                    onChange={e => handleParticipantChange(index, 'emergencyPhone', e.target.value)}
                    placeholder="08xxxxxxxxxx"
                    className="form-input-field"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ===================================================================== */}
      {/* BAGIAN 6: VOUCHER / PROMO */}
      {/* ===================================================================== */}
      <div className="form-section-container">
        <div className="flex items-center gap-2.5 pb-3 border-b border-slate-800 mb-4">
          <Tag className="w-4 h-4 text-emerald-400" />
          <h3 className="text-base font-bold text-white font-heading uppercase tracking-wide">
            Kode Promo / Voucher Diskon
          </h3>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 max-w-md">
          <input
            type="text"
            value={voucherInput}
            onChange={e => setVoucherInput(e.target.value.toUpperCase())}
            placeholder="Masukkan kode promo (misal: EARLYBIRD26)"
            className="form-input-field uppercase"
          />
          <button
            type="button"
            disabled={voucherLoading || !voucherInput.trim()}
            onClick={handleApplyVoucher}
            className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-lg transition-colors shrink-0 disabled:opacity-50"
          >
            {voucherLoading ? 'Memeriksa...' : 'Terapkan'}
          </button>
        </div>

        {appliedVoucher && (
          <div className="mt-3 flex items-center gap-2 text-xs text-[#b0f032] bg-[#b0f032]/10 border border-[#b0f032]/20 p-2.5 rounded-[2px]">
            <CheckCircle className="w-4 h-4 shrink-0" />
            <span>
              {appliedVoucher.message} Potongan harga: <strong>{formatRupiah(appliedVoucher.discount)}</strong>
            </span>
          </div>
        )}

        {voucherError && (
          <div className="mt-3 flex items-center gap-2 text-xs text-[#FF2D78] bg-[#FF2D78]/10 border border-[#FF2D78]/20 p-2.5 rounded-[2px]">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{voucherError}</span>
          </div>
        )}
      </div>

      {/* ===================================================================== */}
      {/* BAGIAN 7: RINGKASAN PEMBAYARAN & SUBMISSION */}
      {/* ===================================================================== */}
      <div className="form-section-container border-[#282938] space-y-6">
        <div className="flex items-center gap-2.5 pb-4 border-b border-[#282938]">
          <CreditCard className="w-5 h-5 text-[#b0f032]" />
          <h3 className="text-lg font-bold text-white font-heading uppercase tracking-wide">
            Ringkasan Tagihan Pembayaran
          </h3>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between text-[#c7c5d3]">
            <span>Subtotal Tiket ({packageData.name}):</span>
            <span className="font-semibold text-white">{formatRupiah(subtotal)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-[#b0f032]">
              <span>Diskon Voucher ({appliedVoucher?.code}):</span>
              <span className="font-semibold">-{formatRupiah(discount)}</span>
            </div>
          )}
          <div className="pt-3 border-t border-[#282938] flex justify-between items-center">
            <span className="text-base font-bold text-white uppercase font-heading">Total Pembayaran:</span>
            <span className="text-3xl sm:text-4xl font-black text-[#b0f032] font-heading">
              {formatRupiah(totalAmount)}
            </span>
          </div>
        </div>

        {/* Agreement Checkbox */}
        <div className="pt-4 border-t border-[#282938]">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              required
              checked={termsAccepted}
              onChange={e => setTermsAccepted(e.target.checked)}
              className="mt-1 w-4 h-4 rounded-[2px] border-[#333443] bg-[#191a29] text-[#b0f032] focus:ring-[#b0f032]"
            />
            <span className="text-xs text-[#c7c5d3] leading-relaxed">
              Saya menyatakan bahwa data yang diisi adalah benar, telah membaca serta menyetujui{' '}
              <Link href="/terms" target="_blank" className="text-[#b0f032] underline">
                Syarat & Ketentuan
              </Link>
              , Regulasi Perlombaan, dan Pernyataan Tanggung Jawab Peserta Kesamben Fest — Run On Sunday 5K.
            </span>
          </label>
        </div>

        {/* Error message */}
        {submitError && (
          <div className="p-4 rounded-[2px] bg-[#FF2D78]/10 border border-[#FF2D78]/30 text-[#FF2D78] text-xs flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[#FF2D78] shrink-0 mt-0.5" />
            <div className="leading-relaxed">{submitError}</div>
          </div>
        )}

        {/* Action Button */}
        <button
          type="submit"
          disabled={submitting}
          className="w-full py-4 bg-[#b0f032] hover:bg-[#b6f638] text-[#233600] font-black text-lg rounded-[2px] shadow-[0_4px_24px_rgba(176,240,50,0.3)] uppercase tracking-wider font-heading flex items-center justify-center gap-2 transition-all disabled:opacity-50"
        >
          {submitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Memproses Pendaftaran...
            </>
          ) : (
            <>
              LANJUT PEMBAYARAN
              <CreditCard className="w-5 h-5" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
