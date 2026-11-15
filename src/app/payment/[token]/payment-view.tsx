'use client';

import { useState, useEffect } from 'react';
import imageCompression from 'browser-image-compression';
import Link from 'next/link';
import {
  CreditCard,
  Copy,
  Check,
  Upload,
  Clock,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  FileText,
  Loader2,
  ExternalLink,
  ShieldAlert,
  ArrowRight,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Registration, BankAccount, EventInfo } from '@/lib/types';
import { formatRupiah, formatDateTimeIndo } from '@/lib/utils';
import { startNavigationProgress, stopNavigationProgress } from '@/components/navigation-progress-bar';

interface PaymentViewProps {
  registration: Registration;
  bankAccounts: BankAccount[];
  event: EventInfo;
}

export function PaymentView({ registration, bankAccounts, event }: PaymentViewProps) {
  const [selectedBank, setSelectedBank] = useState<string>(bankAccounts[0]?.id || '');
  const [copiedBankId, setCopiedBankId] = useState<string | null>(null);

  // File upload state
  const [file, setFile] = useState<File | null>(null);
  const [compressing, setCompressing] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [currentReg, setCurrentReg] = useState<Registration>(registration);

  // Countdown timer to payment deadline
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number; seconds: number }>({
    hours: 24,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    if (currentReg.status === 'APPROVED') {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    }

    const target = new Date(currentReg.payment_deadline).getTime();
    const timer = setInterval(() => {
      const now = Date.now();
      const diff = target - now;
      if (diff <= 0) {
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
        clearInterval(timer);
      } else {
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setTimeLeft({ hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [currentReg]);

  // Copy account number
  const handleCopyAccount = (bankId: string, accNum: string) => {
    navigator.clipboard.writeText(accNum);
    setCopiedBankId(bankId);
    setTimeout(() => setCopiedBankId(null), 2500);
  };

  // Handle file select
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      setUploadError('');
      setFile(null);
      setPreviewUrl(null);

      // Only compress images (not PDF)
      if (selected.type.startsWith('image/')) {
        setCompressing(true);
        try {
          const compressed = await imageCompression(selected, {
            maxSizeMB: 0.25,        // Target hemat max 250KB di sisi client
            maxWidthOrHeight: 1200, // Dimensi optimal untuk struk m-banking
            useWebWorker: true,
            fileType: 'image/jpeg',
          });
          setFile(compressed);

          // Generate preview from compressed result
          const reader = new FileReader();
          reader.onload = ev => {
            setPreviewUrl(ev.target?.result as string);
          };
          reader.readAsDataURL(compressed);
        } catch {
          // Compression failed — fallback to original
          setFile(selected);
          const reader = new FileReader();
          reader.onload = ev => setPreviewUrl(ev.target?.result as string);
          reader.readAsDataURL(selected);
        } finally {
          setCompressing(false);
        }
      } else {
        // PDF — langsung pakai tanpa kompresi
        setFile(selected);
        setPreviewUrl(null);
      }
    }
  };

  // Handle submit payment proof
  const handleUploadProof = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setUploadError('Harap pilih file bukti transfer.');
      return;
    }
    if (!selectedBank) {
      setUploadError('Harap pilih rekening bank tujuan transfer.');
      return;
    }
    if (compressing) {
      setUploadError('Mohon tunggu, gambar sedang dikompres...');
      return;
    }

    setUploading(true);
    setUploadError('');
    startNavigationProgress();

    try {
      const formData = new FormData();
      formData.append('token', currentReg.access_token);
      formData.append('bankAccountId', selectedBank);
      formData.append('file', file);

      const res = await fetch('/api/payment/upload', {
        method: 'POST',
        body: formData,
      });

      const resData = await res.json();

      if (!res.ok || !resData.success) {
        setUploadError(resData.error || 'Gagal mengunggah bukti pembayaran.');
        setUploading(false);
        stopNavigationProgress();
        return;
      }

      setCurrentReg(resData.registration);
      setUploading(false);
      stopNavigationProgress();
    } catch {
      setUploadError('Terjadi gangguan jaringan saat mengunggah. Coba lagi.');
      setUploading(false);
      stopNavigationProgress();
    }
  };

  // WhatsApp automatic message generator
  const activeBank = bankAccounts.find(b => b.id === selectedBank);
  const waPanitia = (event.whatsapp_number || '6285152043694').replace(/\D/g, '') || '6285152043694';
  const waMessage = `Halo Panitia Kesamben Fest, saya ingin mengonfirmasi pembayaran pendaftaran Run On Sunday 5K.\n\nID Pendaftaran: ${currentReg.registration_code}\nNama PIC: ${currentReg.pic_name}\nTotal Pembayaran: ${formatRupiah(currentReg.total_amount)}\nStatus: Bukti transfer sudah diunggah.\n\nMohon bantuannya untuk melakukan pengecekan dan verifikasi pembayaran. Terima kasih.`;
  const waLink = `https://wa.me/${waPanitia}?text=${encodeURIComponent(waMessage)}`;

  return (
    <div className="space-y-8 font-body">
      {/* ===================================================================== */}
      {/* STATUS BANNER */}
      {/* ===================================================================== */}
      {currentReg.status === 'APPROVED' && (
        <div className="p-6 rounded-xl bg-[#b0f032]/10 border-2 border-[#b0f032] text-center space-y-3">
          <div className="w-14 h-14 rounded-[2px] bg-[#b0f032] text-[#233600] flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(176,240,50,0.35)]">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white font-heading uppercase tracking-wide">
            Pembayaran Lunas & Terverifikasi!
          </h2>
          <p className="text-sm text-[#c7c5d3] max-w-lg mx-auto">
            Selamat! Pendaftaran Anda telah resmi disetujui. Nomor BIB dan identitas peserta telah siap.
          </p>
          <div className="pt-2">
            <Link
              href={`/registration/${currentReg.access_token}`}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#b0f032] hover:bg-[#b6f638] text-[#233600] font-black text-xs uppercase tracking-wider rounded-[2px] shadow-[0_4px_16px_rgba(176,240,50,0.3)] transition-all font-heading"
            >
              Lihat E-Ticket & Nomor BIB Peserta
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}

      {currentReg.status === 'WAITING_VERIFICATION' && (
        <div className="p-6 rounded-xl bg-[#04045e]/40 border border-[#bfc2ff]/30 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[2px] bg-[#bfc2ff]/10 text-[#bfc2ff] text-xs font-bold uppercase tracking-wider font-label-caps">
            <Clock className="w-4 h-4 animate-spin text-[#b0f032]" />
            Menunggu Verifikasi Admin
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white font-heading uppercase">
            Bukti Transfer Telah Kami Terima
          </h2>
          <p className="text-xs sm:text-sm text-[#c7c5d3] max-w-xl mx-auto leading-relaxed">
            Panitia sedang memvalidasi pembayaran Anda. Proses verifikasi biasanya memakan waktu maksimal 1x24 jam kerja.
            Untuk percepatan, Anda dapat mengirim konfirmasi via WhatsApp.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-[#b0f032] hover:bg-[#b6f638] text-[#233600] font-bold text-xs rounded-[2px] flex items-center gap-2 shadow-[0_4px_16px_rgba(176,240,50,0.25)] transition-all uppercase font-label-caps"
            >
              <MessageCircle className="w-4 h-4" />
              Konfirmasi via WhatsApp Panitia
            </a>
            <Link
              href={`/registration/${currentReg.access_token}`}
              className="px-5 py-2.5 bg-[#191a29] border border-[#282938] hover:border-[#b0f032] text-white font-bold text-xs rounded-[2px] flex items-center gap-1.5 transition-all uppercase font-label-caps"
            >
              <FileText className="w-4 h-4 text-[#b0f032]" />
              Lihat Detail Pendaftaran
            </Link>
          </div>
        </div>
      )}

      {currentReg.status === 'REJECTED' && (
        <div className="p-6 rounded-xl bg-[#FF2D78]/10 border border-[#FF2D78]/40 text-left space-y-3">
          <div className="flex items-center gap-2.5 text-[#FF2D78] font-bold text-sm uppercase font-label-caps">
            <ShieldAlert className="w-5 h-5 shrink-0" />
            <span>Pembayaran Memerlukan Perbaikan</span>
          </div>
          <div className="p-4 rounded-[2px] bg-[#111220] border border-[#FF2D78]/20 space-y-1 text-xs">
            <div className="text-[#FF2D78] font-semibold">
              Alasan Penolakan: {currentReg.payments?.[0]?.rejection_reason || 'Bukti transfer tidak sesuai'}
            </div>
            {currentReg.payments?.[0]?.rejection_description && (
              <div className="text-[#c7c5d3]">
                Catatan Panitia: {currentReg.payments[0].rejection_description}
              </div>
            )}
          </div>
          <p className="text-xs text-[#c7c5d3]">
            Silakan periksa kembali dan unggah bukti transfer perbaikan di bawah ini selama masih dalam batas waktu pembayaran.
          </p>
        </div>
      )}

      {/* ===================================================================== */}
      {/* RINGKASAN PENDAFTARAN & COUNTDOWN */}
      {/* ===================================================================== */}
      <div className="form-section-container">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[#282938]">
          <div>
            <div className="text-xs text-[#918f9c] uppercase font-semibold font-label-caps">ID Pendaftaran Resmi</div>
            <div className="text-2xl sm:text-3xl font-black text-[#b0f032] font-mono tracking-wide">
              {currentReg.registration_code}
            </div>
          </div>

          {/* Payment Deadline Countdown */}
          {currentReg.status === 'PENDING_PAYMENT' && (
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-[2px] bg-[#111220] border border-[#b0f032]/40 text-[#b0f032] text-xs font-bold font-mono">
              <Clock className="w-4 h-4 shrink-0 animate-pulse text-[#b0f032]" />
              <span>
                Sisa Waktu: {String(timeLeft.hours).padStart(2, '0')}:
                {String(timeLeft.minutes).padStart(2, '0')}:
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 text-xs text-[#c7c5d3]">
          <div>
            <span className="text-[#918f9c] block font-medium">Nama PIC:</span>
            <span className="font-bold text-white">{currentReg.pic_name}</span>
          </div>
          <div>
            <span className="text-[#918f9c] block font-medium">Paket Tiket:</span>
            <span className="font-bold text-white uppercase font-heading text-sm">{currentReg.package?.name || 'Paket Lari'}</span>
          </div>
          <div>
            <span className="text-[#918f9c] block font-medium">Jumlah Peserta:</span>
            <span className="font-bold text-white">{currentReg.participants?.length || 1} Orang</span>
          </div>
          <div>
            <span className="text-[#918f9c] block font-medium">Total Tagihan:</span>
            <span className="text-xl font-black text-[#b0f032] font-heading">
              {formatRupiah(currentReg.total_amount)}
            </span>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* INFORMASI REKENING BANK */}
      {/* ===================================================================== */}
      <div className="form-section-container space-y-6">
        <div className="flex items-center gap-2.5 pb-4 border-b border-[#282938]">
          <CreditCard className="w-5 h-5 text-[#b0f032]" />
          <div>
            <h3 className="text-base font-bold text-white font-heading uppercase tracking-wide">
              Pilihan Rekening Pembayaran Resmi
            </h3>
            <p className="text-xs text-[#c7c5d3]">
              Silakan lakukan transfer tepat sejumlah{' '}
              <strong className="text-[#b0f032] font-heading text-sm">{formatRupiah(currentReg.total_amount)}</strong> ke salah satu rekening di bawah ini:
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {bankAccounts.map(bank => {
            const isSelected = selectedBank === bank.id;
            const isCopied = copiedBankId === bank.id;

            return (
              <div
                key={bank.id}
                onClick={() => setSelectedBank(bank.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer relative ${
                  isSelected
                    ? 'bg-[#191a29] border-[#b0f032] shadow-[0_0_16px_rgba(176,240,50,0.15)]'
                    : 'bg-[#191a29]/60 border-[#282938] hover:border-[#333443]'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="text-sm font-bold text-white font-heading uppercase tracking-wider">{bank.bank_name}</div>
                  {bank.logo_url && (
                    <img src={bank.logo_url} alt={bank.bank_name} className="h-6 object-contain" />
                  )}
                </div>

                <div className="bg-[#111220] p-3 rounded-[2px] border border-[#282938] flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[10px] text-[#918f9c] uppercase font-label-caps">Nomor Rekening:</div>
                    <div className="text-lg font-mono font-black text-[#b0f032] tracking-wider">
                      {bank.account_number}
                    </div>
                    <div className="text-xs text-[#c7c5d3] font-medium mt-0.5">
                      a.n. {bank.account_holder}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={e => {
                      e.stopPropagation();
                      handleCopyAccount(bank.id, bank.account_number);
                    }}
                    className={`px-3 py-2 rounded-[2px] text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors ${
                      isCopied
                        ? 'bg-[#b0f032] text-[#233600]'
                        : 'bg-[#282938] hover:bg-[#333443] text-white'
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Tersalin
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Salin
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ===================================================================== */}
      {/* FORM UPLOAD BUKTI TRANSFER */}
      {/* ===================================================================== */}
      {(currentReg.status === 'PENDING_PAYMENT' || currentReg.status === 'REJECTED') && (
        <form onSubmit={handleUploadProof} className="form-section-container space-y-6">
          <div className="flex items-center gap-2.5 pb-4 border-b border-[#282938]">
            <Upload className="w-5 h-5 text-[#b0f032]" />
            <div>
              <h3 className="text-base font-bold text-white font-heading uppercase tracking-wide">
                Unggah Bukti Transfer Pembayaran
              </h3>
              <p className="text-xs text-[#c7c5d3]">
                Format yang diterima: JPG, JPEG, PNG, atau PDF (Ukuran maksimal 5MB).
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <label className="block text-xs font-bold text-white uppercase font-label-caps">
              Pilih File Bukti Pembayaran: <span className="text-[#FF2D78]">*</span>
            </label>
            <div className="border-2 border-dashed border-[#333443] hover:border-[#b0f032]/60 rounded-xl p-6 text-center transition-colors bg-[#111220]">
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,application/pdf"
                onChange={handleFileChange}
                className="hidden"
                id="payment-proof-input"
              />
              <label
                htmlFor="payment-proof-input"
                className="cursor-pointer flex flex-col items-center justify-center space-y-2"
              >
                <div className="w-12 h-12 rounded-[2px] bg-[#1d1e2d] border border-[#282938] flex items-center justify-center text-[#b0f032]">
                  {compressing ? (
                    <Loader2 className="w-6 h-6 animate-spin" />
                  ) : (
                    <Upload className="w-6 h-6" />
                  )}
                </div>
                <div className="text-sm font-semibold text-white">
                  {compressing
                    ? 'Mengompres gambar...'
                    : file
                    ? file.name
                    : 'Klik untuk memilih bukti transfer'}
                </div>
                <div className="text-xs text-[#918f9c]">
                  {compressing
                    ? 'Mohon tunggu sebentar'
                    : file
                    ? `${(file.size / 1024).toFixed(1)} KB (sudah dikompres)`
                    : 'JPG, PNG, atau PDF hingga 5MB — gambar otomatis dikompres'}
                </div>
              </label>
            </div>

            {/* Image Preview */}
            {previewUrl && (
              <div className="p-3 bg-[#111220] rounded-xl border border-[#282938] max-w-sm mx-auto">
                <div className="text-[11px] font-semibold text-[#c7c5d3] mb-2 font-label-caps uppercase">Pratinjau Bukti:</div>
                <img
                  src={previewUrl}
                  alt="Bukti Transfer"
                  className="max-h-56 w-auto mx-auto rounded-lg object-contain"
                />
              </div>
            )}

            {uploadError && (
              <div className="p-3 rounded-[2px] bg-[#FF2D78]/10 border border-[#FF2D78]/30 text-[#FF2D78] text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{uploadError}</span>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={uploading || compressing || !file}
            className="w-full py-4 bg-[#b0f032] hover:bg-[#b6f638] text-[#233600] font-black text-base uppercase tracking-wider rounded-[2px] shadow-[0_4px_20px_rgba(176,240,50,0.3)] font-heading flex items-center justify-center gap-2 transition-all disabled:opacity-50"
          >
            {compressing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Mengompres Gambar...
              </>
            ) : uploading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Mengunggah & Menyimpan...
              </>
            ) : (
              <>
                <Upload className="w-5 h-5" />
                KIRIM BUKTI PEMBAYARAN
              </>
            )}
          </button>
        </form>
      )}

      {/* WhatsApp Panitia Help Section */}
      <div className="p-4 sm:p-5 rounded-xl bg-[#1d1e2d] border border-[#282938] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#c7c5d3]">
        <div>
          <span className="text-[#918f9c] block font-label-caps text-[10px] uppercase font-bold">
            Contact Person (CP) Konfirmasi Pembayaran:
          </span>
          <span className="text-white font-bold font-mono text-sm tracking-wide">
            +62 851-5204-3694
          </span>
          <p className="text-[11px] text-[#918f9c] mt-0.5">
            Butuh bantuan kendala pembayaran atau percepatan verifikasi manual? Hubungi panitia via WhatsApp.
          </p>
        </div>
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2.5 bg-[#b0f032] hover:bg-[#b6f638] text-[#233600] rounded-[2px] font-black uppercase tracking-wider font-heading text-xs flex items-center gap-2 shadow-[0_4px_16px_rgba(176,240,50,0.25)] transition-all shrink-0"
        >
          <MessageCircle className="w-4 h-4" />
          Konfirmasi via WhatsApp CP
        </a>
      </div>
    </div>
  );
}
