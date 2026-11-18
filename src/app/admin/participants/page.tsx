import { dataService } from '@/lib/data-service';
import { ParticipantsClient } from './participants-client';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function AdminParticipantsPage() {
  const participants = await dataService.getAdminParticipants();

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-white font-heading uppercase tracking-tight">
          Master Peserta & Nomor BIB
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Data seluruh pelari resmi, alokasi nomor BIB, username sistem, dan kontak darurat.
        </p>
      </div>

      <ParticipantsClient initialParticipants={participants} />
    </div>
  );
}
