import { Metadata } from 'next';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { dataService } from '@/lib/data-service';
import { RouteDetailClient } from './route-detail-client';

export const metadata: Metadata = {
  title: 'Peta & Detail Rute 5K | Run On Sunday Kesamben Fest 2026',
  description:
    'Peta visual resmi rute 5K Run On Sunday Kesamben Fest. Start dan finish di SMK Pemuda 3 Kesamben, melintasi Jl. Dieng dan Tuwuhrejo Park.',
  openGraph: {
    title: 'Peta & Detail Rute 5K — Run On Sunday Kesamben Fest',
    description:
      'Peta visual rute 5K lintasan datar asri ramah keluarga di Kecamatan Kesamben, Kabupaten Blitar.',
    images: ['/images/rute-5k-kesamben.jpg'],
  },
};

export default async function RoutePage() {
  const event = await dataService.getEvent();

  return (
    <div className="min-h-screen bg-[#0c0d1b] flex flex-col font-body selection:bg-[#b0f032] selection:text-[#0c0d1b]">
      <Navbar eventName={event.name} logoUrl={event.logo_url} />
      <main className="flex-1 pt-24 pb-20">
        <RouteDetailClient event={event} />
      </main>
      <Footer eventData={event} />
    </div>
  );
}
