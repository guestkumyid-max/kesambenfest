import { Mail, CheckCircle2, Clock, XCircle, Inbox } from 'lucide-react';
import { formatDateTimeIndo } from '@/lib/utils';
import { dataService } from '@/lib/data-service';

export const dynamic = 'force-dynamic';

function getEmailTypeBadge(type: string) {
  switch (type) {
    case 'REGISTRATION_CREATED':
      return {
        label: 'Pendaftaran Dibuat',
        color: 'text-sky-400 bg-sky-500/10 border-sky-500/30',
      };
    case 'PAYMENT_PROOF_RECEIVED':
      return {
        label: 'Bukti Diterima',
        color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30',
      };
    case 'PAYMENT_APPROVED':
      return {
        label: 'Pembayaran Disetujui',
        color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
      };
    case 'PAYMENT_REJECTED':
      return {
        label: 'Pembayaran Ditolak',
        color: 'text-rose-400 bg-rose-500/10 border-rose-500/30',
      };
    case 'PAYMENT_REMINDER':
      return {
        label: 'Pengingat Bayar',
        color: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
      };
    case 'REGISTRATION_EXPIRED':
      return {
        label: 'Pendaftaran Kedaluwarsa',
        color: 'text-slate-400 bg-slate-500/10 border-slate-500/30',
      };
    default:
      return {
        label: type,
        color: 'text-slate-400 bg-slate-500/10 border-slate-500/30',
      };
  }
}

export default async function AdminEmailLogsPage() {
  const emailLogs = await dataService.getEmailLogs(100);

  const totalLogs = emailLogs.length;
  const sentCount = emailLogs.filter(l => l.status === 'SENT').length;
  const failedCount = emailLogs.filter(l => l.status === 'FAILED').length;
  const pendingCount = emailLogs.filter(l => l.status === 'PENDING').length;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-white font-heading uppercase tracking-tight">
          Log Pengiriman Email Otomatis (Resend)
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Riwayat live database pengiriman email konfirmasi pendaftaran, bukti transfer, persetujuan BIB, dan penolakan pembayaran.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Email</p>
            <p className="text-2xl font-black text-white mt-1">{totalLogs}</p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300">
            <Mail className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">Terkirim</p>
            <p className="text-2xl font-black text-emerald-400 mt-1">{sentCount}</p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold text-rose-400 uppercase tracking-wider">Gagal</p>
            <p className="text-2xl font-black text-rose-400 mt-1">{failedCount}</p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
            <XCircle className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">Pending</p>
            <p className="text-2xl font-black text-amber-400 mt-1">{pendingCount}</p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
            <Clock className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Table Container */}
      <div className="form-section-container overflow-hidden p-0 border border-slate-800 rounded-xl bg-slate-900/40">
        {emailLogs.length === 0 ? (
          <div className="text-center py-16 px-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-slate-800/80 border border-slate-700 flex items-center justify-center text-slate-400 mb-3">
              <Inbox className="w-7 h-7" />
            </div>
            <h3 className="text-base font-bold text-white mb-1">Belum Ada Riwayat Log Email</h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Setiap email pendaftaran, penerimaan bukti transfer, persetujuan, atau penolakan yang diproses oleh sistem akan otomatis tercatat di halaman ini secara real-time.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300 min-w-[700px]">
              <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
                <tr>
                  <th className="py-3.5 px-4">Penerima Email</th>
                  <th className="py-3.5 px-4">Tipe Notifikasi</th>
                  <th className="py-3.5 px-4">Waktu Terkirim</th>
                  <th className="py-3.5 px-4">Status Pengiriman</th>
                  <th className="py-3.5 px-4 text-right">Keterangan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {emailLogs.map(log => {
                  const typeBadge = getEmailTypeBadge(log.email_type);
                  return (
                    <tr key={log.id} className="hover:bg-slate-800/30 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-white">{log.recipient_email}</div>
                        {log.registration && (
                          <div className="text-[11px] text-slate-400 flex items-center gap-1.5 mt-0.5">
                            <span className="font-mono text-primary font-bold">{log.registration.registration_code}</span>
                            <span>•</span>
                            <span className="truncate max-w-[160px]">{log.registration.pic_name}</span>
                          </div>
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border ${typeBadge.color}`}>
                          {typeBadge.label}
                        </span>
                        <div className="font-mono text-[9px] text-slate-500 mt-1">{log.email_type}</div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-400">
                        {formatDateTimeIndo(log.sent_at || log.created_at)}
                      </td>
                      <td className="py-3.5 px-4">
                        {log.status === 'SENT' ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                            <CheckCircle2 className="w-3 h-3" />
                            TERKIRIM
                          </span>
                        ) : log.status === 'FAILED' ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/10 text-rose-400 border border-rose-500/30">
                            <XCircle className="w-3 h-3" />
                            GAGAL
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30">
                            <Clock className="w-3 h-3" />
                            PENDING
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        {log.error_message ? (
                          <span className={log.status === 'FAILED' ? 'text-rose-400 text-[11px]' : 'text-slate-400 text-[11px]'}>
                            {log.error_message}
                          </span>
                        ) : (
                          <span className="text-slate-500 text-[11px]">
                            Dispatched via Resend Backend
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
