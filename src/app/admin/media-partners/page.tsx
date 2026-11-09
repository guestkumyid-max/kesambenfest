import { dataService } from '@/lib/data-service';
import { MediaPartnersClient } from './media-partners-client';

export default async function AdminMediaPartnersPage() {
  const mediaPartners = await dataService.getAllMediaPartnersAdmin();

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-white font-heading uppercase tracking-tight">
          Manajemen Sponsor & Media Partner
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Kelola logo, nama, tautan website, dan urutan tampil mitra resmi di landing page.
        </p>
      </div>

      <MediaPartnersClient initialMediaPartners={mediaPartners} />
    </div>
  );
}
