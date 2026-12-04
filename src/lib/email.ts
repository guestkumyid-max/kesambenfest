import { Resend } from 'resend';
import { formatRupiah } from './utils';
import { createAdminClient } from './supabase/admin';
import { isBlockedEmailDomain } from './email-validation';

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  return apiKey ? new Resend(apiKey) : null;
}

function getFromEmail() {
  return process.env.EMAIL_FROM || 'Kesamben Fest <tiket@kesambenfest.my.id>';
}

function getSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (envUrl && !envUrl.includes('localhost') && !envUrl.includes('127.0.0.1')) {
    return envUrl.replace(/\/$/, '');
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return 'https://kesambenfest.my.id';
}

async function saveEmailLog({
  registrationId,
  registrationCode,
  recipientEmail,
  emailType,
  status,
  errorMessage,
}: {
  registrationId?: string;
  registrationCode?: string;
  recipientEmail: string;
  emailType: string;
  status: 'SENT' | 'FAILED' | 'PENDING';
  errorMessage?: string | null;
}) {
  try {
    const admin = createAdminClient();
    if (!admin) return;

    let targetUuid = registrationId;
    const isUUID =
      targetUuid &&
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(targetUuid);

    if (!isUUID && registrationCode) {
      const { data: reg } = await admin
        .from('registrations')
        .select('id')
        .eq('registration_code', registrationCode)
        .single();
      if (reg?.id) {
        targetUuid = reg.id;
      }
    }

    if (targetUuid && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(targetUuid)) {
      await admin.from('email_logs').insert({
        registration_id: targetUuid,
        recipient_email: recipientEmail,
        email_type: emailType,
        status: status,
        error_message: errorMessage || null,
        sent_at: status === 'SENT' ? new Date().toISOString() : null,
      });
    }
  } catch (err) {
    console.error('Failed to log email transaction:', err);
  }
}

export interface SendEmailParams {
  registrationId: string;
  recipientEmail: string;
  recipientName: string;
  type:
    | 'REGISTRATION_CREATED'
    | 'PAYMENT_PROOF_RECEIVED'
    | 'PAYMENT_APPROVED'
    | 'PAYMENT_REJECTED'
    | 'PAYMENT_REMINDER'
    | 'REGISTRATION_EXPIRED';
  data: {
    registrationCode: string;
    accessToken?: string;
    totalAmount: number;
    paymentDeadline?: string;
    packageName: string;
    rejectionReason?: string;
    rejectionDescription?: string;
    participants?: {
      fullName: string;
      bibNumber?: string;
      bibName?: string;
      email?: string;
      username?: string;
      jerseySize?: string;
    }[];
  };
}

export async function sendNotificationEmail(params: SendEmailParams): Promise<{ success: boolean; error?: string }> {
  const { recipientEmail, recipientName, type, data } = params;

  let subject = '';
  let htmlContent = '';

  const siteUrl = getSiteUrl();
  const statusQuery = data.accessToken
    ? `code=${encodeURIComponent(data.registrationCode)}&token=${encodeURIComponent(data.accessToken)}`
    : `code=${encodeURIComponent(data.registrationCode)}`;
  const statusLink = `${siteUrl}/registration/status?${statusQuery}`;

  switch (type) {
    case 'REGISTRATION_CREATED':
      subject = `Pendaftaran Berhasil Dibuat - ${data.registrationCode}`;
      htmlContent = `
        <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0f172a; color: #f8fafc; padding: 32px; border-radius: 12px;">
          <div style="border-bottom: 2px solid #22c55e; padding-bottom: 16px; margin-bottom: 24px;">
            <h1 style="color: #22c55e; margin: 0; font-size: 24px; text-transform: uppercase; letter-spacing: 1px;">Kesamben Fest 2026</h1>
            <p style="color: #94a3b8; margin: 4px 0 0 0; font-size: 14px;">Konfirmasi Pendaftaran Tiket Lari</p>
          </div>
          <p>Halo <strong>${recipientName}</strong>,</p>
          <p>Terima kasih telah mendaftar di <strong>Kesamben Fest 2026</strong>. Pendaftaran kamu telah kami terima dan saat ini menunggu proses pembayaran.</p>
          
          <div style="background: #1e293b; padding: 20px; border-radius: 8px; margin: 24px 0; border: 1px solid #334155;">
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr><td style="color: #94a3b8; padding: 6px 0;">ID Pendaftaran:</td><td style="font-weight: bold; text-align: right; color: #38bdf8;">${data.registrationCode}</td></tr>
              <tr><td style="color: #94a3b8; padding: 6px 0;">Paket:</td><td style="font-weight: bold; text-align: right;">${data.packageName}</td></tr>
              <tr><td style="color: #94a3b8; padding: 6px 0;">Total Pembayaran:</td><td style="font-weight: bold; text-align: right; color: #22c55e; font-size: 16px;">${formatRupiah(data.totalAmount)}</td></tr>
              <tr><td style="color: #94a3b8; padding: 6px 0;">Batas Waktu:</td><td style="font-weight: bold; text-align: right; color: #f59e0b;">${data.paymentDeadline || '24 Jam'}</td></tr>
            </table>
          </div>

          <p>Silakan segera lakukan transfer bank dan unggah bukti transfer kamu melalui halaman pembayaran di bawah ini:</p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${statusLink}" style="background: #22c55e; color: #0f172a; padding: 14px 28px; font-weight: bold; text-decoration: none; border-radius: 8px; display: inline-block;">Halaman Pembayaran & Status</a>
          </div>
          <p style="font-size: 12px; color: #64748b; margin-top: 32px; border-top: 1px solid #334155; padding-top: 16px;">Jika kamu memiliki pertanyaan, hubungi panitia melalui WhatsApp di website kami.</p>
        </div>
      `;
      break;

    case 'PAYMENT_PROOF_RECEIVED':
      subject = `Bukti Transfer Diterima - ${data.registrationCode}`;
      htmlContent = `
        <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0f172a; color: #f8fafc; padding: 32px; border-radius: 12px;">
          <h2 style="color: #38bdf8; margin-top: 0;">Bukti Transfer Berhasil Diunggah</h2>
          <p>Halo <strong>${recipientName}</strong>,</p>
          <p>Bukti transfer untuk pendaftaran <strong>${data.registrationCode}</strong> telah kami terima. Tim panitia sedang melakukan verifikasi pembayaran.</p>
          <p>Proses verifikasi membutuhkan waktu maksimal 1x24 jam kerja. Kamu akan menerima email notifikasi segera setelah pembayaran disetujui.</p>
        </div>
      `;
      break;

    case 'PAYMENT_APPROVED':
      subject = `Pembayaran Pendaftaran Berhasil Diverifikasi! - ${data.registrationCode}`;
      const participantsListHtml = data.participants && data.participants.length > 0
        ? data.participants.map(p => `
          <div style="background: #090d16; padding: 12px; border-radius: 6px; margin-bottom: 8px; border: 1px solid #334155;">
            <p style="margin: 0; font-weight: bold; color: #f8fafc; font-size: 14px;">${p.fullName}</p>
            <p style="margin: 4px 0 0 0; font-size: 13px; color: #94a3b8;">
              Email: <span style="color: #38bdf8; font-weight: bold;">${p.email || '-'}</span> | 
              Nama BIB: <span style="color: #22c55e; font-weight: bold;">${p.bibName || p.username || p.fullName}</span>
            </p>
          </div>
        `).join('')
        : '';

      htmlContent = `
        <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0f172a; color: #f8fafc; padding: 32px; border-radius: 12px;">
          <div style="border-bottom: 2px solid #22c55e; padding-bottom: 16px; margin-bottom: 24px;">
            <h1 style="color: #22c55e; margin: 0; font-size: 24px;">Kesamben Fest 2026</h1>
            <p style="color: #94a3b8; margin: 4px 0 0 0; font-size: 14px;">Pembayaran Terverifikasi (LUNAS) — Run On Sunday 5K</p>
          </div>
          <p>Halo <strong>${recipientName}</strong>,</p>
          <p>Selamat! Pembayaran pendaftaran Running Event kamu telah <strong style="color: #22c55e;">BERHASIL DIVERIFIKASI</strong> oleh panitia Kesamben Fest.</p>
          
          <div style="background: #1e293b; padding: 20px; border-radius: 8px; margin: 24px 0; border: 1px solid #334155;">
            <p style="margin-top: 0; color: #94a3b8; font-size: 13px; text-transform: uppercase;">Informasi Peserta Terdaftar:</p>
            ${participantsListHtml}
            <div style="margin-top: 16px; padding-top: 12px; border-top: 1px solid #334155; font-size: 14px;">
              <span style="color: #94a3b8;">Status Pembayaran:</span> <strong style="color: #22c55e;">LUNAS</strong>
            </div>
          </div>

          <div style="background: #090d16; border: 1px solid #334155; padding: 16px; border-radius: 8px; margin: 20px 0; font-size: 13px;">
            <p style="margin: 0 0 8px 0; font-weight: bold; color: #22c55e; font-size: 14px;">📌 PENGAMBILAN NOMOR BIB:</p>
            <p style="margin: 3px 0; color: #f8fafc;">• <strong>Tanggal:</strong> 16 - 17 Desember 2026</p>
            <p style="margin: 3px 0; color: #f8fafc;">• <strong>Lokasi:</strong> Samadya Coffee Kesamben</p>
            <p style="margin: 3px 0; color: #f8fafc;">• <strong>Syarat:</strong> Membawa bukti nomor registrasi (<strong>${data.registrationCode}</strong>)</p>
            <p style="margin: 3px 0; color: #f8fafc;">• <strong>Perwakilan:</strong> Pengambilan dapat diwakilkan dengan membawa bukti nomor registrasi peserta yang diwakilkan</p>
            <p style="margin: 8px 0 0 0; color: #94a3b8; font-size: 12px;">*Pelayanan pengambilan BIB hanya dilayani pada tempat, tanggal, dan jam yang ditentukan oleh panitia.</p>
          </div>

          <div style="background: #090d16; border: 1px solid #334155; padding: 16px; border-radius: 8px; margin: 20px 0; font-size: 13px;">
            <p style="margin: 0 0 8px 0; font-weight: bold; color: #38bdf8; font-size: 14px;">🏃 JADWAL RACE DAY:</p>
            <p style="margin: 3px 0; color: #f8fafc;">• <strong>Hari, Tanggal:</strong> Minggu, 20 Desember 2026</p>
            <p style="margin: 3px 0; color: #f8fafc;">• <strong>Start &amp; Finish:</strong> SMK Pemuda 3 Kesamben</p>
            <p style="margin: 3px 0; color: #f8fafc;">• <strong>Start Race:</strong> 05:30 WIB (Wajib hadir 30 menit sebelum start / 05:00 WIB)</p>
            <p style="margin: 3px 0; color: #f8fafc;">• <strong>Kategori:</strong> Fun Run 5K (Tanpa Cut Off Time / COT)</p>
            <p style="margin: 3px 0; color: #f8fafc;">• <strong>Fasilitas:</strong> Official Medic & Free Fast Cleaning Shoes siaga di venue</p>
          </div>

          <div style="text-align: center; margin: 28px 0;">
            <a href="${statusLink}" style="background: #22c55e; color: #0f172a; padding: 14px 28px; font-weight: bold; text-decoration: none; border-radius: 8px; display: inline-block; font-size: 14px;">Buka E-Ticket & Status Pendaftaran</a>
          </div>

          <p>Simpan email ini sebagai bukti pendaftaran resmi dan bawa saat pengambilan nomor BIB di Samadya Coffee Kesamben.</p>
          <p style="font-weight: bold; color: #22c55e;">Sampai bertemu di garis start!</p>
        </div>
      `;
      break;

    case 'PAYMENT_REJECTED':
      subject = `Pembayaran Pendaftaran Memerlukan Perbaikan - ${data.registrationCode}`;
      htmlContent = `
        <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0f172a; color: #f8fafc; padding: 32px; border-radius: 12px;">
          <h2 style="color: #ef4444; margin-top: 0;">Pembayaran Belum Dapat Disetujui</h2>
          <p>Halo <strong>${recipientName}</strong>,</p>
          <p>Mohon maaf, pembayaran pendaftaran untuk kode <strong>${data.registrationCode}</strong> belum dapat kami setujui.</p>
          
          <div style="background: #450a0a; border: 1px solid #991b1b; padding: 16px; border-radius: 8px; margin: 20px 0;">
            <p style="color: #fca5a5; margin: 0; font-weight: bold;">Alasan Penolakan:</p>
            <p style="color: #ffffff; margin: 4px 0 0 0;">${data.rejectionReason || 'Bukti transfer tidak sesuai atau tidak terbaca'}</p>
            ${data.rejectionDescription ? `<p style="color: #fecaca; font-size: 13px; margin: 8px 0 0 0;">Catatan: ${data.rejectionDescription}</p>` : ''}
          </div>

          <p>Silakan periksa kembali transfer kamu dan unggah bukti transfer perbaikan melalui link berikut:</p>
          <div style="text-align: center; margin: 24px 0;">
            <a href="${statusLink}" style="background: #3b82f6; color: #ffffff; padding: 12px 24px; font-weight: bold; text-decoration: none; border-radius: 6px; display: inline-block;">Unggah Ulang Bukti Pembayaran</a>
          </div>
        </div>
      `;
      break;

    default:
      subject = `Informasi Pendaftaran - ${data.registrationCode}`;
      htmlContent = `<p>Halo ${recipientName}, ada pembaruan pada pendaftaran kamu.</p>`;
  }

  // Guard: do not dispatch emails to dummy/reserved domains (protects Resend bounce reputation)
  if (isBlockedEmailDomain(recipientEmail)) {
    await saveEmailLog({
      registrationId: params.registrationId,
      registrationCode: data.registrationCode,
      recipientEmail,
      emailType: type,
      status: 'FAILED',
      errorMessage: 'Diblokir: Domain email tidak valid / dummy',
    });
    return { success: false, error: 'Domain email diblokir oleh sistem keamanan.' };
  }

  // Attempt sending via Resend if API key is present
  const resend = getResendClient();
  const fromEmail = getFromEmail();

  if (resend) {
    try {
      let targetEmail = recipientEmail;
      let finalSubject = subject;
      let finalHtml = htmlContent;

      // Resend sandbox protection: 'onboarding@resend.dev' restricts sending exclusively to the account owner.
      // In dev/test mode, reroute to account owner so the user receives the test email in their Gmail inbox without error.
      const isResendSandbox = fromEmail.includes('resend.dev');
      const sandboxOwner = process.env.RESEND_SANDBOX_OWNER || 'tyasdvawpth@gmail.com';

      if (isResendSandbox && recipientEmail.toLowerCase().trim() !== sandboxOwner.toLowerCase().trim()) {
        targetEmail = sandboxOwner;
        finalSubject = `[TEST MODE - Tujuan: ${recipientEmail}] ${subject}`;
        const sandboxBanner = `
          <div style="background: #fef08a; color: #854d0e; padding: 12px 16px; border-radius: 8px; margin-bottom: 20px; font-size: 13px; font-family: sans-serif; border: 1px solid #fde047; line-height: 1.5;">
            <strong>⚠️ [RESEND SANDBOX TESTING]</strong><br />
            Email ini seharusnya dikirim ke peserta: <strong>${recipientEmail}</strong> (${recipientName}).<br />
            Karena domain pengirim masih menggunakan domain uji coba bawaan <code>onboarding@resend.dev</code>, Resend mengarahkan pengiriman ke inbox pemilik akun Anda (<strong>${sandboxOwner}</strong>) agar Anda bisa mengecek hasil tampilannya.
          </div>
        `;
        finalHtml = sandboxBanner + htmlContent;
      }

      const response = await resend.emails.send({
        from: fromEmail,
        to: targetEmail,
        subject: finalSubject,
        html: finalHtml,
      });

      if (response.error) {
        console.error('Resend error:', response.error);
        await saveEmailLog({
          registrationId: params.registrationId,
          registrationCode: data.registrationCode,
          recipientEmail,
          emailType: type,
          status: 'FAILED',
          errorMessage: response.error.message,
        });
        return { success: false, error: response.error.message };
      }

      const successNote =
        isResendSandbox && targetEmail !== recipientEmail
          ? `Terkirim via Sandbox (dialihkan ke ${sandboxOwner})`
          : 'Terkirim via Resend Backend';

      await saveEmailLog({
        registrationId: params.registrationId,
        registrationCode: data.registrationCode,
        recipientEmail,
        emailType: type,
        status: 'SENT',
        errorMessage: successNote,
      });

      return { success: true };
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unknown email send error';
      console.error('Failed to send email via Resend:', msg);
      await saveEmailLog({
        registrationId: params.registrationId,
        registrationCode: data.registrationCode,
        recipientEmail,
        emailType: type,
        status: 'FAILED',
        errorMessage: msg,
      });
      return { success: false, error: msg };
    }
  } else {
    // Graceful fallback when Resend API key is not yet added in environment
    console.log(`[SIMULATED EMAIL] To: ${recipientEmail} | Subject: ${subject}`);
    await saveEmailLog({
      registrationId: params.registrationId,
      registrationCode: data.registrationCode,
      recipientEmail,
      emailType: type,
      status: 'SENT',
      errorMessage: 'Dispatched via Dev Simulation (RESEND_API_KEY belum dikonfigurasi)',
    });
    return { success: true };
  }
}
