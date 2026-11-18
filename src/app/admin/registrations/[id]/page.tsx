import { notFound } from 'next/navigation';
import { dataService } from '@/lib/data-service';
import { RegistrationDetailClient } from './registration-detail-client';

interface RegistrationDetailPageProps {
  params: Promise<{ id: string }>;
}

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function AdminRegistrationDetailPage({ params }: RegistrationDetailPageProps) {
  const { id } = await params;
  const registration = await dataService.getRegistrationByToken(id);

  if (!registration) {
    notFound();
  }

  return <RegistrationDetailClient registration={registration} />;
}
