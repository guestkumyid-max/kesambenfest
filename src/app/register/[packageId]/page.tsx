import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { dataService } from '@/lib/data-service';
import { RegistrationForm } from './registration-form';
import { ArrowLeft, Shield } from 'lucide-react';

interface RegisterPageProps {
  params: Promise<{ packageId: string }>;
}

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function RegisterPage({ params }: RegisterPageProps) {
  const { packageId } = await params;
  const pkg = await dataService.getPackageById(packageId);

  if (!pkg) {
    notFound();
  }

  const event = await dataService.getEvent();

  return (
    <div className="flex flex-col min-h-screen bg-[#111220] text-[#e2e1f5]">
      <Navbar />

      <main className="flex-1 pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8 w-full">
        {/* Navigation & Header */}
        <div className="space-y-3">
          <Link
            href="/#races"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#b0f032] hover:text-[#b6f638] transition-colors font-label-caps"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Pilihan Kategori
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="font-label-caps text-[10px] text-[#b0f032] uppercase tracking-widest font-bold block mb-1">
                REGISTRATION PORTAL // STEP 01
              </span>
              <h1 className="text-3xl sm:text-5xl font-black text-white font-heading uppercase tracking-tight">
                Formulir Pendaftaran Tiket
              </h1>
              <p className="text-xs sm:text-sm text-[#c7c5d3]">
                Lengkapi data PIC dan seluruh data pelari dengan cermat dan benar.
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] bg-[#1d1e2d] border border-[#282938] text-[11px] font-semibold text-[#c7c5d3]">
              <Shield className="w-3.5 h-3.5 text-[#b0f032]" />
              Verifikasi Sistem & Enkripsi Aman
            </div>
          </div>
        </div>

        {/* Step Indicator */}
        <div className="grid grid-cols-3 gap-2 text-center text-xs font-heading uppercase tracking-wider font-bold border-b border-[#282938] pb-4">
          <div className="text-[#b0f032] flex items-center justify-center gap-2 pb-1 border-b-2 border-[#b0f032]">
            <span className="w-5 h-5 rounded-[2px] bg-[#b0f032] text-[#233600] text-[11px] font-black flex items-center justify-center">
              1
            </span>
            <span className="text-sm">Isi Formulir</span>
          </div>
          <div className="text-[#918f9c] flex items-center justify-center gap-2 pb-1">
            <span className="w-5 h-5 rounded-[2px] bg-[#1d1e2d] text-[#918f9c] text-[11px] font-black flex items-center justify-center border border-[#282938]">
              2
            </span>
            <span className="text-sm">Pembayaran</span>
          </div>
          <div className="text-[#918f9c] flex items-center justify-center gap-2 pb-1">
            <span className="w-5 h-5 rounded-[2px] bg-[#1d1e2d] text-[#918f9c] text-[11px] font-black flex items-center justify-center border border-[#282938]">
              3
            </span>
            <span className="text-sm">Verifikasi & BIB</span>
          </div>
        </div>

        {/* Form Container */}
        <RegistrationForm packageData={pkg} />
      </main>

      <Footer eventData={event} />
    </div>
  );
}
