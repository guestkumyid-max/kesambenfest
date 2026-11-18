import { dataService } from '@/lib/data-service';
import { RegistrationsClient } from './registrations-client';

interface RegistrationsPageProps {
  searchParams: Promise<{ status?: string }>;
}

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function AdminRegistrationsPage({ searchParams }: RegistrationsPageProps) {
  const { status } = await searchParams;
  const registrations = await dataService.getAdminRegistrations();
  const packages = await dataService.getAllPackagesAdmin();

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-white font-heading uppercase tracking-tight">
          Manajemen Data Pendaftaran
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Kelola seluruh transaksi pendaftaran tiket, periksa status pembayaran, dan verifikasi bukti transfer.
        </p>
      </div>

      <RegistrationsClient
        initialRegistrations={registrations}
        packages={packages}
        initialStatusFilter={status || ''}
      />
    </div>
  );
}
