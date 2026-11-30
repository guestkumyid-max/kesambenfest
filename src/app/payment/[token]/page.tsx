import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { dataService } from '@/lib/data-service';
import { PaymentView } from './payment-view';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

interface PaymentPageProps {
  params: Promise<{ token: string }>;
}

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function PaymentPage({ params }: PaymentPageProps) {
  const { token } = await params;
  const registration = await dataService.getRegistrationByToken(token);

  if (!registration) {
    notFound();
  }

  const bankAccounts = await dataService.getBankAccounts();
  const event = await dataService.getEvent();

  return (
    <>
      <Navbar />

      <main className="flex-1 pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
        <div className="space-y-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Beranda
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h1 className="text-2xl sm:text-4xl font-black text-white font-heading uppercase tracking-tight">
                Instruksi Pembayaran & Bukti Transfer
              </h1>
              <p className="text-xs sm:text-sm text-slate-400">
                Selesaikan transfer bank dan unggah bukti pembayaran Anda untuk verifikasi nomor BIB.
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] font-semibold text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Sistem Pembayaran Terverifikasi
            </div>
          </div>
        </div>

        {/* Step Indicator */}
        <div className="grid grid-cols-3 gap-2 text-center text-xs font-semibold border-b border-slate-800 pb-4">
          <div className="text-slate-400 flex items-center justify-center gap-2 pb-1">
            <span className="w-5 h-5 rounded-full bg-slate-800 text-slate-400 text-[11px] font-black flex items-center justify-center">
              ✓
            </span>
            <span>Isi Formulir</span>
          </div>
          <div className="text-emerald-400 flex items-center justify-center gap-2 pb-1 border-b-2 border-emerald-400">
            <span className="w-5 h-5 rounded-full bg-emerald-500 text-slate-950 text-[11px] font-black flex items-center justify-center">
              2
            </span>
            <span>Pembayaran</span>
          </div>
          <div className="text-slate-500 flex items-center justify-center gap-2 pb-1">
            <span className="w-5 h-5 rounded-full bg-slate-800 text-slate-400 text-[11px] font-black flex items-center justify-center">
              3
            </span>
            <span>Verifikasi & BIB</span>
          </div>
        </div>

        <PaymentView registration={registration} bankAccounts={bankAccounts} event={event} />
      </main>

      <Footer
        eventData={{
          name: event.name,
          whatsapp_number: event.whatsapp_number,
          contact_email: event.contact_email,
          instagram_url: event.instagram_url,
          event_location: event.event_location,
        }}
      />
    </>
  );
}
