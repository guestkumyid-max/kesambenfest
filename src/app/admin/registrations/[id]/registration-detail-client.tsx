'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Clock,
  ShieldAlert,
  User,
  Users,
  CreditCard,
  Download,
  ExternalLink,
  Loader2,
  AlertTriangle,
  ZoomIn,
  Ban,
  Trash2,
} from 'lucide-react';
import { Registration } from '@/lib/types';
import { formatRupiah, formatDateIndo, formatDateTimeIndo } from '@/lib/utils';

interface RegistrationDetailClientProps {
  registration: Registration;
}

export function RegistrationDetailClient({ registration: initialData }: RegistrationDetailClientProps) {
  const router = useRouter();
  const [registration, setRegistration] = useState<Registration>(initialData);

  // Verification states
  const [approving, setApproving] = useState(false);
  const [approveModalOpen, setApproveModalOpen] = useState(false);
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState('Nominal transfer tidak sesuai');
  const [rejectDesc, setRejectDesc] = useState('');
  const [rejecting, setRejecting] = useState(false);
  const [actionMessage, setActionMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Cancel / Refund states
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [cancelReason, setCancelReason] = useState('Peserta mengajukan permohonan refund / batal');
  const [cancelNotes, setCancelNotes] = useState('');
  const [cancelling, setCancelling] = useState(false);

  // Hard Delete states
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');
  const [deleting, setDeleting] = useState(false);

  // Proof Modal
  const [proofModalOpen, setProofModalOpen] = useState(false);

  const payment = registration.payments?.[0];

  // Handle Approve
  const handleApprove = async () => {
    setApproving(true);
    setActionMessage(null);
    setApproveModalOpen(false);

    try {
      const res = await fetch('/api/admin/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ registrationId: registration.id, adminName: 'Admin Panitia' }),
      });

      const data = await res.json();
      if (data.success) {
        router.refresh();
        setRegistration(prev => ({
          ...prev,
          status: 'APPROVED',
          payments: prev.payments?.map(p => ({
            ...p,
            status: 'APPROVED',
            verified_by_name: 'Admin Panitia',
            verified_at: new Date().toISOString(),
          })),
        }));
        let successText = 'Pembayaran BERHASIL DISETUJUI! Email konfirmasi dengan nomor BIB telah dikirim ke PIC.';
        if (data.emailSent === false && data.emailError) {
          successText = `Pembayaran BERHASIL DISETUJUI! Namun email notifikasi gagal dikirim: ${data.emailError}`;
        }
        setActionMessage({
          type: 'success',
          text: successText,
        });
      } else {
        setActionMessage({ type: 'error', text: data.error || 'Gagal menyetujui pembayaran.' });
      }
    } catch {
      setActionMessage({ type: 'error', text: 'Terjadi kesalahan sistem saat menyetujui.' });
    } finally {
      setApproving(false);
    }
  };

  // Handle Reject
  const handleRejectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRejecting(true);
    setActionMessage(null);

    try {
      const res = await fetch('/api/admin/reject', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          registrationId: registration.id,
          reason: rejectReason,
          description: rejectDesc,
          adminName: 'Admin Panitia',
        }),
      });

      const data = await res.json();
      if (data.success) {
        router.refresh();
        setRegistration(prev => ({
          ...prev,
          status: 'REJECTED',
          payments: prev.payments?.map(p => ({
            ...p,
            status: 'REJECTED',
            rejection_reason: rejectReason,
            rejection_description: rejectDesc,
            verified_by_name: 'Admin Panitia',
            verified_at: new Date().toISOString(),
          })),
        }));
        setRejectModalOpen(false);
        let rejectText = 'Pembayaran DITOLAK. Email pemberitahuan dan perbaikan bukti transfer telah dikirim ke PIC.';
        if (data.emailSent === false && data.emailError) {
          rejectText = `Pembayaran DITOLAK. Namun email notifikasi gagal dikirim: ${data.emailError}`;
        }
        setActionMessage({
          type: 'success',
          text: rejectText,
        });
      } else {
        setActionMessage({ type: 'error', text: data.error || 'Gagal menolak pembayaran.' });
      }
    } catch {
      setActionMessage({ type: 'error', text: 'Terjadi kesalahan sistem saat menolak.' });
    } finally {
      setRejecting(false);
    }
  };

  // Handle Cancel / Refund
  const handleCancelSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCancelling(true);
    setActionMessage(null);

    try {
      const res = await fetch('/api/admin/cancel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          registrationId: registration.id,
          reason: cancelNotes ? `${cancelReason} (${cancelNotes})` : cancelReason,
          adminName: 'Admin Panitia',
        }),
      });

      const data = await res.json();
      if (data.success) {
        router.refresh();
        setRegistration(prev => ({
          ...prev,
          status: 'CANCELLED',
        }));
        setCancelModalOpen(false);
        setActionMessage({
          type: 'success',
          text: 'Pendaftaran BERHASIL DIBATALKAN / REFUND. Kuota tiket telah dikembalikan.',
        });
      } else {
        setActionMessage({ type: 'error', text: data.error || 'Gagal membatalkan pendaftaran.' });
      }
    } catch {
      setActionMessage({ type: 'error', text: 'Terjadi kesalahan sistem saat membatalkan pendaftaran.' });
    } finally {
      setCancelling(false);
    }
  };

  // Handle Hard Delete
  const handleDeleteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (deleteConfirmText.trim().toUpperCase() !== 'DELETE') return;

    setDeleting(true);
    setActionMessage(null);

    try {
      const res = await fetch('/api/admin/delete-registration', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          registrationId: registration.id,
          confirmation: deleteConfirmText.trim(),
        }),
      });

      const data = await res.json();
      if (data.success) {
        setDeleteModalOpen(false);
        router.push('/admin/registrations');
      } else {
        setActionMessage({ type: 'error', text: data.error || 'Gagal menghapus pendaftaran.' });
        setDeleteModalOpen(false);
      }
    } catch {
      setActionMessage({ type: 'error', text: 'Terjadi kesalahan sistem saat menghapus data.' });
      setDeleteModalOpen(false);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <Link
            href="/admin/registrations"
            className="inline-flex items-center gap-1.5 text-xs text-[#b0f032] hover:text-[#b6f638] font-bold uppercase tracking-wider font-label-caps mb-1"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Daftar Pendaftaran
          </Link>
          <h1 className="text-3xl sm:text-4xl font-black text-white font-mono uppercase tracking-tight">
            Detail Pendaftaran: {registration.registration_code}
          </h1>
          <p className="text-xs text-[#c7c5d3]">
            Dibuat pada {formatDateTimeIndo(registration.created_at)}
          </p>
        </div>

        {/* Verification Status Badge */}
        <div>
          <span
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-[2px] text-xs font-bold uppercase tracking-wider font-label-caps ${
              registration.status === 'APPROVED'
                ? 'bg-[#b0f032]/10 text-[#b0f032] border border-[#b0f032]/40'
                : registration.status === 'WAITING_VERIFICATION'
                  ? 'bg-[#bfc2ff]/10 text-[#bfc2ff] border border-[#bfc2ff]/40'
                  : registration.status === 'REJECTED'
                    ? 'bg-[#FF2D78]/10 text-[#FF2D78] border border-[#FF2D78]/40'
                    : registration.status === 'CANCELLED'
                      ? 'bg-slate-500/20 text-slate-300 border border-slate-500/40'
                      : 'bg-amber-500/10 text-amber-400 border border-amber-500/40'
            }`}
          >
            {registration.status === 'APPROVED' && <CheckCircle2 className="w-4 h-4" />}
            {registration.status === 'WAITING_VERIFICATION' && <Clock className="w-4 h-4" />}
            {registration.status === 'REJECTED' && <XCircle className="w-4 h-4" />}
            {registration.status === 'CANCELLED' && <Ban className="w-4 h-4" />}
            {registration.status === 'CANCELLED' ? 'DIBATALKAN / REFUND' : registration.status}
          </span>
        </div>
      </div>

      {/* Action Notification */}
      {actionMessage && (
        <div
          className={`p-4 rounded-[2px] text-xs flex items-center gap-3 ${
            actionMessage.type === 'success'
              ? 'bg-[#b0f032]/10 border border-[#b0f032]/30 text-[#b0f032]'
              : 'bg-[#FF2D78]/10 border border-[#FF2D78]/30 text-[#FF2D78]'
          }`}
        >
          {actionMessage.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-[#b0f032] shrink-0" />
          ) : (
            <AlertTriangle className="w-5 h-5 text-[#FF2D78] shrink-0" />
          )}
          <span className="font-semibold">{actionMessage.text}</span>
        </div>
      )}

      {/* Verification Actions Banner */}
      <div className="p-5 rounded-xl bg-[#1d1e2d] border border-[#282938] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold text-white uppercase tracking-wider font-label-caps">Aksi Manajemen Pendaftaran</div>
          <p className="text-xs text-[#c7c5d3] mt-0.5">
            Kelola persetujuan, penolakan bukti, status refund/batal, atau hapus data pendaftaran.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            id="btn-approve-payment"
            type="button"
            disabled={approving || registration.status === 'APPROVED' || registration.status === 'CANCELLED'}
            onClick={() => setApproveModalOpen(true)}
            className="px-4 py-2.5 bg-[#b0f032] hover:bg-[#b6f638] text-[#233600] font-black text-xs uppercase tracking-wider rounded-[2px] shadow-[0_4px_16px_rgba(176,240,50,0.3)] transition-all flex items-center gap-2 disabled:opacity-40 font-heading cursor-pointer"
          >
            {approving ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
            Setujui Pembayaran
          </button>

          <button
            type="button"
            disabled={rejecting || registration.status === 'REJECTED' || registration.status === 'CANCELLED'}
            onClick={() => setRejectModalOpen(true)}
            className="px-4 py-2.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 font-bold text-xs uppercase tracking-wider rounded-[2px] transition-all flex items-center gap-2 disabled:opacity-40 cursor-pointer"
          >
            <XCircle className="w-4 h-4" />
            Tolak Pembayaran
          </button>

          <button
            type="button"
            disabled={cancelling || registration.status === 'CANCELLED'}
            onClick={() => setCancelModalOpen(true)}
            className="px-4 py-2.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 font-bold text-xs uppercase tracking-wider rounded-[2px] transition-all flex items-center gap-2 disabled:opacity-40 cursor-pointer"
            title="Ubah status menjadi Dibatalkan / Refund"
          >
            <Ban className="w-4 h-4" />
            Batalkan / Refund
          </button>

          <button
            type="button"
            disabled={deleting}
            onClick={() => {
              setDeleteConfirmText('');
              setDeleteModalOpen(true);
            }}
            className="px-4 py-2.5 bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 border border-rose-700/50 font-bold text-xs uppercase tracking-wider rounded-[2px] transition-all flex items-center gap-2 disabled:opacity-40 cursor-pointer"
            title="Hapus data peserta dan pendaftaran permanen dari database"
          >
            <Trash2 className="w-4 h-4 text-rose-400" />
            Hapus Data
          </button>
        </div>
      </div>

      {/* Grid: PIC & Payment Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* PIC Data */}
        <div className="form-section-container space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <User className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-heading">
              Data Penanggung Jawab (PIC / Billing)
            </h3>
          </div>
          <div className="space-y-3 text-xs">
            <div>
              <span className="text-slate-500 block">Nama Lengkap:</span>
              <span className="font-semibold text-white text-sm">{registration.pic_name}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Email PIC:</span>
              <span className="font-semibold text-slate-200">{registration.pic_email}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Nomor WhatsApp:</span>
              <a
                href={`https://wa.me/${registration.pic_whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-emerald-400 hover:underline"
              >
                +{registration.pic_whatsapp}
              </a>
            </div>
          </div>
        </div>

        {/* Payment Summary */}
        <div className="form-section-container space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <CreditCard className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-heading">
              Informasi Pembayaran
            </h3>
          </div>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between text-slate-400">
              <span>Paket Tiket:</span>
              <span className="font-semibold text-white">{registration.package?.name}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Subtotal:</span>
              <span className="font-semibold text-white">{formatRupiah(registration.subtotal)}</span>
            </div>
            {registration.discount > 0 && (
              <div className="flex justify-between text-emerald-400">
                <span>Diskon ({registration.voucher_code}):</span>
                <span>-{formatRupiah(registration.discount)}</span>
              </div>
            )}
            <div className="pt-2 border-t border-slate-800 flex justify-between items-center text-sm">
              <span className="font-bold text-white">Total Tagihan:</span>
              <span className="text-xl font-black text-emerald-400 font-heading">
                {formatRupiah(registration.total_amount)}
              </span>
            </div>
            {payment?.verified_by_name && (
              <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400">
                Diverifikasi oleh: <strong className="text-slate-200">{payment.verified_by_name}</strong> (
                {formatDateTimeIndo(payment.verified_at || '')})
              </div>
            )}
            {payment?.rejection_reason && (
              <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs">
                <strong>Alasan Penolakan:</strong> {payment.rejection_reason}
                {payment.rejection_description && <div>Catatan: {payment.rejection_description}</div>}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Payment Proof Preview Box */}
      <div className="form-section-container space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider font-heading">
            Bukti Transfer Pembayaran
          </h3>
          {payment?.proof_url && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setProofModalOpen(true)}
                className="px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 flex items-center gap-1.5 transition-colors"
              >
                <ZoomIn className="w-3.5 h-3.5 text-emerald-400" />
                Perbesar
              </button>
              <a
                href={payment.proof_url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 flex items-center gap-1.5 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
                Buka di Tab Baru
              </a>
            </div>
          )}
        </div>

        {payment?.proof_url ? (
          <div className="flex flex-col sm:flex-row items-start gap-6 p-4 rounded-xl bg-slate-950/60 border border-slate-800">
            <div
              onClick={() => setProofModalOpen(true)}
              className="relative w-48 h-48 rounded-lg overflow-hidden bg-slate-900 border border-slate-800 cursor-pointer group shrink-0"
            >
              <img
                src={payment.proof_url}
                alt="Bukti Transfer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-white text-xs font-bold gap-1">
                <ZoomIn className="w-4 h-4" /> Klik Zoom
              </div>
            </div>

            <div className="space-y-2 text-xs text-slate-300">
              <div>
                <span className="text-slate-500 block">Bank Tujuan:</span>
                <span className="font-semibold text-white">
                  {payment.bank_account?.bank_name || 'Bank Pilihan Peserta'}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">Waktu Unggah:</span>
                <span className="font-semibold text-white">{formatDateTimeIndo(payment.uploaded_at)}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Nominal Tagihan:</span>
                <span className="font-bold text-emerald-400 text-sm">{formatRupiah(payment.amount)}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="py-8 text-center text-xs text-slate-500">
            Peserta belum mengunggah bukti transfer pembayaran.
          </div>
        )}
      </div>

      {/* Participants List Table */}
      <div className="form-section-container space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-heading">
              Daftar Peserta ({registration.participants?.length || 1} Orang)
            </h3>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300 min-w-[700px]">
            <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-3 px-3">BIB</th>
                <th className="py-3 px-3">Username</th>
                <th className="py-3 px-3">Nama Lengkap</th>
                <th className="py-3 px-3">Identitas</th>
                <th className="py-3 px-3">Gender / Usia</th>
                <th className="py-3 px-3">Gol. Darah</th>
                <th className="py-3 px-3">Kontak Darurat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {(registration.participants || []).map((p, idx) => (
                <tr key={p.id || idx} className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-3 px-3">
                    <div className="font-mono font-black text-[#b0f032] text-sm">{p.bib_number}</div>
                    <div className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">
                      BIB: {p.bib_name || p.full_name.slice(0, 16).toUpperCase()}
                    </div>
                  </td>
                  <td className="py-3 px-3 font-mono text-[#bfc2ff]">@{p.username}</td>
                  <td className="py-3 px-3 font-semibold text-white">
                    {p.full_name}
                    <div className="text-[10px] text-[#918f9c]">{p.email}</div>
                  </td>
                  <td className="py-3 px-3">
                    {p.identity_number && p.identity_number !== '-' ? (
                      <>
                        <span className="text-[#918f9c]">{p.identity_type}:</span> {p.identity_number}
                      </>
                    ) : (
                      <span className="text-slate-600">-</span>
                    )}
                  </td>
                  <td className="py-3 px-3">
                    {p.gender === 'L' ? 'Laki-laki' : 'Perempuan'}
                    <div className="text-[10px] text-[#918f9c]">Lahir: {p.birth_date}</div>
                  </td>
                  <td className="py-3 px-3">{p.blood_type || '-'}</td>
                  <td className="py-3 px-3 text-[#918f9c]">
                    <div className="font-semibold text-white">{p.emergency_name}</div>
                    <div className="text-[10px]">
                      {p.emergency_relation} • {p.emergency_phone}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Approve Confirmation Modal */}
      {approveModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1d1e2d] border border-[#b0f032]/40 rounded-xl max-w-md w-full p-6 space-y-5 animate-in fade-in-50 zoom-in-95 duration-200 shadow-2xl">
            <div className="flex items-center gap-3 text-[#b0f032] pb-3 border-b border-[#282938]">
              <CheckCircle2 className="w-6 h-6 shrink-0" />
              <h3 className="text-xl font-bold text-white font-heading uppercase">
                Konfirmasi Persetujuan Pembayaran
              </h3>
            </div>

            <div className="space-y-3 text-xs text-[#c7c5d3] leading-relaxed">
              <p>
                Apakah Anda yakin ingin menyetujui pembayaran untuk pendaftaran{' '}
                <strong className="text-white font-mono">{registration.registration_code}</strong> atas nama{' '}
                <strong className="text-white">{registration.pic_name}</strong>?
              </p>
              <div className="p-3 rounded-[2px] bg-[#b0f032]/10 border border-[#b0f032]/30 text-[#b0f032]">
                Sistem akan secara otomatis mengirimkan email konfirmasi resmi berisi nomor BIB dan username kepada PIC.
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#282938]">
              <button
                type="button"
                onClick={() => setApproveModalOpen(false)}
                className="px-4 py-2 rounded-[2px] bg-[#191a29] hover:bg-[#282938] text-xs font-bold text-white uppercase font-label-caps"
              >
                Batal
              </button>
              <button
                id="btn-confirm-approve-action"
                type="button"
                disabled={approving}
                onClick={handleApprove}
                className="px-5 py-2.5 rounded-[2px] bg-[#b0f032] hover:bg-[#b6f638] text-[#233600] font-black text-xs uppercase tracking-wider font-heading flex items-center gap-1.5 shadow-[0_4px_16px_rgba(176,240,50,0.3)]"
              >
                {approving ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                Ya, Setujui Pembayaran
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reject Modal */}
      {rejectModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0c1322] border border-rose-500/40 rounded-2xl max-w-lg w-full p-6 space-y-5 animate-in fade-in-50 zoom-in-95 duration-200">
            <div className="flex items-center gap-3 text-rose-400 pb-3 border-b border-slate-800">
              <ShieldAlert className="w-6 h-6 shrink-0" />
              <h3 className="text-lg font-bold text-white font-heading uppercase">
                Tolak Pembayaran Pendaftaran
              </h3>
            </div>

            <form onSubmit={handleRejectSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-2">
                  Alasan Penolakan <span className="text-rose-400">*</span>
                </label>
                <select
                  value={rejectReason}
                  onChange={e => setRejectReason(e.target.value)}
                  className="form-input-field"
                  required
                >
                  <option value="Nominal transfer tidak sesuai">Nominal transfer tidak sesuai</option>
                  <option value="Bukti transfer tidak terbaca / buram">Bukti transfer tidak terbaca / buram</option>
                  <option value="Dana belum masuk ke mutasi rekening">Dana belum masuk ke mutasi rekening</option>
                  <option value="Rekening tujuan tidak sesuai">Rekening tujuan tidak sesuai</option>
                  <option value="Bukti transfer terindikasi palsu/duplikat">Bukti transfer terindikasi palsu/duplikat</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-2">
                  Catatan Tambahan untuk PIC (Opsional):
                </label>
                <textarea
                  rows={3}
                  value={rejectDesc}
                  onChange={e => setRejectDesc(e.target.value)}
                  placeholder="Jelaskan instruksi perbaikan yang harus dilakukan peserta..."
                  className="form-input-field"
                />
              </div>

              <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300">
                Email otomatis akan dikirim ke <strong>{registration.pic_email}</strong> berisi alasan penolakan dan link untuk mengunggah bukti pembayaran baru.
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setRejectModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={rejecting}
                  className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 disabled:opacity-50"
                >
                  {rejecting ? <Loader2 className="w-4 h-4 animate-spin" /> : <XCircle className="w-4 h-4" />}
                  Konfirmasi Tolak
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Cancel / Refund Modal */}
      {cancelModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0c1322] border border-amber-500/40 rounded-2xl max-w-lg w-full p-6 space-y-5 animate-in fade-in-50 zoom-in-95 duration-200 shadow-2xl">
            <div className="flex items-center gap-3 text-amber-400 pb-3 border-b border-slate-800">
              <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0">
                <Ban className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white font-heading uppercase tracking-wide">
                  Batalkan Pendaftaran / Refund
                </h3>
                <p className="text-[11px] text-amber-400 font-mono">{registration.registration_code}</p>
              </div>
            </div>

            <form onSubmit={handleCancelSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-2">
                  Alasan Pembatalan / Refund <span className="text-amber-400">*</span>
                </label>
                <select
                  value={cancelReason}
                  onChange={e => setCancelReason(e.target.value)}
                  className="form-input-field"
                  required
                >
                  <option value="Peserta mengajukan permohonan refund / batal">Peserta mengajukan permohonan refund / batal</option>
                  <option value="Salah memilih paket tiket / data duplikat">Salah memilih paket tiket / data duplikat</option>
                  <option value="Peserta berhalangan hadir / cedera">Peserta berhalangan hadir / cedera</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-2">
                  Catatan Tambahan Panitia (Opsional):
                </label>
                <textarea
                  rows={2}
                  value={cancelNotes}
                  onChange={e => setCancelNotes(e.target.value)}
                  placeholder="Contoh: Dana telah ditransfer balik oleh panitia..."
                  className="form-input-field"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 space-y-1">
                <div className="font-semibold text-amber-400">Dampak Pembatalan:</div>
                <ul className="list-disc list-inside text-[11px] text-amber-300 space-y-0.5">
                  <li>Status pendaftaran & peserta berubah menjadi <strong>CANCELLED</strong>.</li>
                  <li>Kuota tiket otomatis dikembalikan (+{registration.participants?.length || 1} kuota).</li>
                  <li>Riwayat tetap tersimpan rapi untuk pembukuan panitia.</li>
                </ul>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setCancelModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 transition-colors cursor-pointer"
                >
                  Tutup
                </button>
                <button
                  type="submit"
                  disabled={cancelling}
                  className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#233600] font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 disabled:opacity-50 transition-all shadow-md cursor-pointer"
                >
                  {cancelling ? <Loader2 className="w-4 h-4 animate-spin" /> : <Ban className="w-4 h-4" />}
                  Konfirmasi Batalkan / Refund
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0c1322] border border-rose-500/50 rounded-2xl max-w-lg w-full p-6 space-y-5 animate-in fade-in-50 zoom-in-95 duration-200 shadow-2xl">
            <div className="flex items-center gap-3 text-rose-500 pb-3 border-b border-slate-800">
              <div className="w-10 h-10 rounded-full bg-rose-500/10 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5 text-rose-500" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white font-heading uppercase tracking-wide">
                  Hapus Permanen Pendaftaran
                </h3>
                <p className="text-[11px] text-rose-400 font-mono">{registration.registration_code}</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-2 text-xs text-rose-200">
              <div className="font-bold text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                PERINGATAN: Tindakan Ini Menghapus Data Secara Permanen!
              </div>
              <p className="text-[11px] leading-relaxed">
                Data pendaftaran <strong>{registration.registration_code}</strong>, data peserta (<strong>{registration.pic_name}</strong> dkk), serta berkas bukti transfer akan <strong>DIHAPUS TUNTAS</strong> dari database. Kuota tiket akan otomatis dikembalikan (+{registration.participants?.length || 1} kuota).
              </p>
            </div>

            <form onSubmit={handleDeleteSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-1.5">
                  Untuk mengonfirmasi, ketik kata <span className="font-mono font-bold text-rose-400 bg-rose-500/20 px-1.5 py-0.5 rounded">DELETE</span> di bawah ini:
                </label>
                <input
                  type="text"
                  value={deleteConfirmText}
                  onChange={e => setDeleteConfirmText(e.target.value)}
                  placeholder="Ketik DELETE untuk konfirmasi..."
                  autoFocus
                  className="form-input-field font-mono font-bold tracking-wider uppercase placeholder:normal-case placeholder:font-normal placeholder:tracking-normal"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setDeleteModalOpen(false);
                    setDeleteConfirmText('');
                  }}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 transition-colors cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={deleting || deleteConfirmText.trim().toUpperCase() !== 'DELETE'}
                  className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-lg shadow-rose-950 cursor-pointer"
                >
                  {deleting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                  Hapus Permanen
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Proof Zoom Modal */}
      {proofModalOpen && payment?.proof_url && (
        <div
          onClick={() => setProofModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
        >
          <div className="max-w-3xl max-h-[90vh] bg-slate-950 p-2 rounded-2xl border border-slate-800">
            <img
              src={payment.proof_url}
              alt="Zoom Bukti"
              className="max-h-[85vh] w-auto mx-auto rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
