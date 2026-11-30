import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { dataService } from '@/lib/data-service';
import { formatRupiah, formatDateIndo } from '@/lib/utils';
import {
  CheckCircle2,
  Clock,
  XCircle,
  ShieldAlert,
  ArrowLeft,
  Users,
  CreditCard,
  User,
  Ticket,
  MessageCircle,
  ExternalLink,
  Shield,
  Activity,
} from 'lucide-react';

interface RegistrationDetailPageProps {
  params: Promise<{ token: string }>;
}

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function RegistrationDetailPage({ params }: RegistrationDetailPageProps) {
  const { token } = await params;
  const registration = await dataService.getRegistrationByToken(token);

  if (!registration) {
    notFound();
  }

  const event = await dataService.getEvent();

  // Status Badge config
  const statusConfig: Record<
    string,
    { label: string; bg: string; text: string; border: string; icon: typeof CheckCircle2 }
  > = {
    APPROVED: {
      label: 'Lunas / Terverifikasi',
      bg: 'bg-[#b0f032]/10',
      text: 'text-[#b0f032]',
      border: 'border-[#b0f032]/40',
      icon: CheckCircle2,
    },
    WAITING_VERIFICATION: {
      label: 'Menunggu Verifikasi Admin',
      bg: 'bg-[#bfc2ff]/10',
      text: 'text-[#bfc2ff]',
      border: 'border-[#bfc2ff]/40',
      icon: Clock,
    },
    PENDING_PAYMENT: {
      label: 'Menunggu Pembayaran',
      bg: 'bg-amber-500/10',
      text: 'text-amber-400',
      border: 'border-amber-500/40',
      icon: Clock,
    },
    REJECTED: {
      label: 'Pembayaran Ditolak',
      bg: 'bg-[#FF2D78]/10',
      text: 'text-[#FF2D78]',
      border: 'border-[#FF2D78]/40',
      icon: ShieldAlert,
    },
    EXPIRED: {
      label: 'Kedaluwarsa (Expired)',
      bg: 'bg-[#191a29]',
      text: 'text-[#918f9c]',
      border: 'border-[#282938]',
      icon: XCircle,
    },
    CANCELLED: {
      label: 'Dibatalkan',
      bg: 'bg-[#191a29]',
      text: 'text-[#918f9c]',
      border: 'border-[#282938]',
      icon: XCircle,
    },
  };

  const currentStatus = statusConfig[registration.status] || statusConfig.PENDING_PAYMENT;
  const StatusIcon = currentStatus.icon;

  const waPanitia = (event.whatsapp_number || '6285152043694').replace(/\D/g, '') || '6285152043694';
  const waMessage = `Halo Panitia Kesamben Fest, saya ingin menanyakan status pendaftaran Run On Sunday 5K.\n\nID Pendaftaran: ${registration.registration_code}\nNama PIC: ${registration.pic_name}\nStatus: ${currentStatus.label}`;
  const waLink = `https://wa.me/${waPanitia}?text=${encodeURIComponent(waMessage)}`;

  return (
    <div className="flex flex-col min-h-screen bg-[#111220] text-[#e2e1f5]">
      <Navbar />

      <main className="flex-1 pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8 w-full font-body">
        {/* Navigation & Header */}
        <div className="space-y-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#b0f032] hover:text-[#b6f638] transition-colors font-label-caps"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Beranda
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="font-label-caps text-[10px] text-[#b0f032] uppercase tracking-widest font-bold block mb-1">
                OFFICIAL ATHLETE PASS
              </span>
              <h1 className="text-3xl sm:text-5xl font-black text-white font-mono uppercase tracking-tight">
                {registration.registration_code}
              </h1>
            </div>

            <div
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-[2px] border text-xs sm:text-sm font-bold uppercase tracking-wider font-label-caps ${currentStatus.bg} ${currentStatus.text} ${currentStatus.border}`}
            >
              <StatusIcon className="w-4 h-4" />
              {currentStatus.label}
            </div>
          </div>
        </div>

        {/* Action Callout if Pending or Rejected */}
        {(registration.status === 'PENDING_PAYMENT' || registration.status === 'REJECTED') && (
          <div className="p-5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1 text-xs">
              <div className="text-amber-300 font-bold uppercase tracking-wide font-label-caps">
                Pembayaran Belum Selesai
              </div>
              <p className="text-[#c7c5d3]">
                Silakan lakukan transfer senilai{' '}
                <strong className="text-white font-heading text-sm">{formatRupiah(registration.total_amount)}</strong> dan unggah bukti transfer.
              </p>
            </div>
            <Link
              href={`/payment/${registration.access_token}`}
              className="px-5 py-2.5 bg-[#b0f032] hover:bg-[#b6f638] text-[#233600] font-heading font-black text-xs uppercase tracking-wider rounded-[2px] shadow-[0_4px_16px_rgba(176,240,50,0.3)] transition-all shrink-0"
            >
              Bayar Sekarang →
            </Link>
          </div>
        )}

        {/* E-Ticket Card Banner */}
        <div className="bg-[#1d1e2d] border border-[#282938] rounded-xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-[#282938]">
            <div>
              <span className="font-label-caps text-[10px] text-[#b0f032] uppercase tracking-widest font-bold block mb-1">
                E-TICKET RESMI // RACE CONFIRMATION SLIP
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white font-heading uppercase">{event.name}</h2>
              <p className="text-xs text-[#c7c5d3] mt-0.5">{event.event_location}</p>
            </div>
            <div className="text-left sm:text-right">
              <div className="font-label-caps text-[10px] text-[#918f9c] uppercase font-bold">Hari Pelaksanaan</div>
              <div className="text-sm font-bold text-white uppercase font-heading">{formatDateIndo(event.event_date)}</div>
              <div className="text-xs text-[#b0f032] font-mono font-bold">{event.event_time}</div>
            </div>
          </div>

          {/* Participant Cards */}
          <div className="space-y-4">
            <div className="font-label-caps text-xs font-bold uppercase tracking-wider text-[#918f9c] flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#b0f032]" />
              Daftar Peserta ({registration.participants?.length || 1} Peserta):
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(registration.participants || []).map((participant, idx) => (
                <div
                  key={participant.id || idx}
                  className="p-5 rounded-xl bg-[#111220] border border-[#282938] space-y-4 relative overflow-hidden group hover:border-[#b0f032]/60 transition-colors shadow-md"
                >
                  {/* Top: Name & Info */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-label-caps text-[10px] text-[#918f9c] uppercase">Peserta #{idx + 1}</div>
                      <div className="text-lg font-bold text-white font-heading uppercase group-hover:text-[#b0f032] transition-colors">
                        {participant.full_name}
                      </div>
                      <div className="text-xs text-[#918f9c] font-mono">
                        @{participant.username} • {participant.gender === 'L' ? 'Laki-laki' : 'Perempuan'}
                      </div>
                    </div>
                  </div>

                  {/* Participant Meta Details */}
                  <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[#282938] text-xs text-[#c7c5d3]">
                    <div>
                      <span className="text-[#918f9c] block font-label-caps text-[10px]">Kategori:</span>
                      <span className="font-bold text-white uppercase font-heading text-sm">
                        {participant.category_variant || registration.package?.name}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#918f9c] block font-label-caps text-[10px]">Gol. Darah:</span>
                      <span className="font-mono text-white font-bold">{participant.blood_type || '-'}</span>
                    </div>
                    {participant.identity_number && participant.identity_number !== '-' && (
                      <div className="col-span-2">
                        <span className="text-[#918f9c] block font-label-caps text-[10px]">
                          Identitas ({participant.identity_type}):
                        </span>
                        <span className="font-mono text-white">{participant.identity_number}</span>
                      </div>
                    )}
                  </div>

                  {/* Emergency Contact */}
                  <div className="pt-2 border-t border-[#282938] text-[11px] text-[#918f9c]">
                    Kontak Darurat: <strong className="text-white">{participant.emergency_name}</strong> (
                    {participant.emergency_relation}) • {participant.emergency_phone}
                  </div>
                </div>
              ))}
            </div>

            {/* Jadwal Pengambilan Nomor BIB Resmi */}
            <div className="p-4 sm:p-5 rounded-lg bg-[#0c0d1b] border border-[#282938] space-y-2">
              <div className="flex items-center gap-2">
                <Ticket className="w-4 h-4 text-[#b0f032]" />
                <h4 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider font-heading">
                  Informasi Pengambilan Nomor BIB
                </h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#c7c5d3] pt-2 border-t border-[#282938]/60">
                <div>
                  <span className="text-[#918f9c] block font-label-caps text-[10px]">Tanggal Pengambilan:</span>
                  <span className="font-bold text-white">16 - 17 Desember 2026</span>
                </div>
                <div>
                  <span className="text-[#918f9c] block font-label-caps text-[10px]">Lokasi Pengambilan BIB:</span>
                  <span className="font-bold text-[#b0f032]">Samadya Coffee Kesamben</span>
                </div>
                <div>
                  <span className="text-[#918f9c] block font-label-caps text-[10px]">Waktu &amp; Titik Start:</span>
                  <span className="font-bold text-white">05:30 WIB • SMK Pemuda 3 Kesamben</span>
                </div>
                <div>
                  <span className="text-[#918f9c] block font-label-caps text-[10px]">Titik Finish:</span>
                  <span className="font-bold text-[#b0f032]">SMK Pemuda 3 Kesamben</span>
                </div>
              </div>
              <p className="text-[11px] text-[#918f9c] pt-2 border-t border-[#282938]/40 leading-relaxed">
                📌 <strong>Ketentuan:</strong> Pengambilan nomor BIB wajib membawa bukti nomor registrasi (<span className="text-[#b0f032] font-mono font-bold">{registration.registration_code}</span>). Pengambilan nomor BIB dapat diwakilkan dengan membawa nomor registrasi peserta yang diwakilkan. Pengambilan BIB hanya dilayani pada tempat, tanggal, dan jam yang ditentukan oleh panitia.
              </p>
            </div>
          </div>
        </div>

        {/* PIC & Payment Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* PIC Data */}
          <div className="bg-[#1d1e2d] border border-[#282938] rounded-xl p-5 space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-[#282938]">
              <User className="w-4 h-4 text-[#b0f032]" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-heading">
                Penanggung Jawab (PIC)
              </h3>
            </div>
            <div className="space-y-2 text-xs text-[#c7c5d3]">
              <div>
                <span className="text-[#918f9c] block font-label-caps text-[10px]">Nama Lengkap:</span>
                <span className="font-semibold text-white">{registration.pic_name}</span>
              </div>
              <div>
                <span className="text-[#918f9c] block font-label-caps text-[10px]">Email PIC:</span>
                <span className="font-semibold text-white font-mono">{registration.pic_email}</span>
              </div>
              <div>
                <span className="text-[#918f9c] block font-label-caps text-[10px]">Nomor WhatsApp:</span>
                <span className="font-semibold text-white font-mono">{registration.pic_whatsapp}</span>
              </div>
            </div>
          </div>

          {/* Billing Breakdown */}
          <div className="bg-[#1d1e2d] border border-[#282938] rounded-xl p-5 space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-[#282938]">
              <CreditCard className="w-4 h-4 text-[#b0f032]" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-heading">
                Rincian Pembayaran
              </h3>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-[#c7c5d3]">
                <span>Subtotal Paket:</span>
                <span className="text-white font-medium">{formatRupiah(registration.subtotal)}</span>
              </div>
              {registration.discount > 0 && (
                <div className="flex justify-between text-[#b0f032]">
                  <span>Diskon Promo ({registration.voucher_code}):</span>
                  <span>-{formatRupiah(registration.discount)}</span>
                </div>
              )}
              <div className="pt-2 border-t border-[#282938] flex justify-between items-center text-sm">
                <span className="font-bold text-white uppercase font-heading">Total Tagihan:</span>
                <span className="text-xl font-black text-[#b0f032] font-heading">
                  {formatRupiah(registration.total_amount)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#282938]">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-[2px] bg-[#1d1e2d] border border-[#282938] hover:border-[#b0f032] text-xs font-bold uppercase tracking-wider font-label-caps text-white flex items-center gap-2 transition-all"
          >
            <MessageCircle className="w-4 h-4 text-[#b0f032]" />
            Bantuan WhatsApp Panitia
          </a>

          <div className="flex items-center gap-3">
            <Link
              href={`/payment/${registration.access_token}`}
              className="px-5 py-2.5 rounded-[2px] bg-[#191a29] border border-[#282938] hover:border-[#b0f032] text-xs font-bold uppercase tracking-wider font-label-caps text-white transition-all"
            >
              Halaman Pembayaran
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
