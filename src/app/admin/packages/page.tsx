import { dataService } from '@/lib/data-service';
import { PackagesClient } from './packages-client';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function AdminPackagesPage() {
  const packages = await dataService.getAllPackagesAdmin();

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-white font-heading uppercase tracking-tight">
          Manajemen Paket Tiket & Kategori
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Atur kategori Single, Duo, Triple, Quarted, harga, kuota, usia minimal, dan fasilitas peserta.
        </p>
      </div>

      <PackagesClient initialPackages={packages} />
    </div>
  );
}
