import { dataService } from '@/lib/data-service';
import { SettingsClient } from './settings-client';

export default async function AdminSettingsPage() {
  const event = await dataService.getEvent();

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-white font-heading uppercase tracking-tight">
          Pengaturan & Informasi Event
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Ubah nama event, hero banner, tanggal, nomor WhatsApp panitia, lokasi, rute, dan FAQ tanpa perlu ubah source code.
        </p>
      </div>

      <SettingsClient initialEvent={event} />
    </div>
  );
}
