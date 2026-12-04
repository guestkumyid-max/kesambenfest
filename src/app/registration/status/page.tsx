import { redirect } from 'next/navigation';
import { dataService } from '@/lib/data-service';
import { RegistrationStatusClient } from './status-client';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface RegistrationStatusPageProps {
  searchParams: Promise<{ code?: string; token?: string }>;
}

export default async function RegistrationStatusPage({ searchParams }: RegistrationStatusPageProps) {
  const params = await searchParams;
  const rawCode = params?.code?.trim() || '';
  const cleanCode = rawCode.toUpperCase();
  const rawToken = params?.token?.trim() || '';

  // When email link includes unique access_token, verify strictly by token so deleted registrations never resolve to another user's code
  if (rawToken) {
    const registration = await dataService.getRegistrationByToken(rawToken);
    if (
      registration?.access_token &&
      registration.access_token === rawToken &&
      (!cleanCode || registration.registration_code.toUpperCase() === cleanCode)
    ) {
      if (registration.status === 'PENDING_PAYMENT' || registration.status === 'REJECTED') {
        redirect(`/payment/${registration.access_token}`);
      }
      redirect(`/registration/${registration.access_token}`);
    }

    return (
      <RegistrationStatusClient
        initialCode=""
        initialError={`Pendaftaran${cleanCode ? ` dengan kode "${cleanCode}"` : ''} tidak ditemukan atau sudah dihapus / kedaluwarsa.`}
      />
    );
  }

  if (rawCode) {
    const registration = await dataService.getRegistrationByCode(rawCode);
    if (registration?.access_token) {
      if (registration.status === 'PENDING_PAYMENT' || registration.status === 'REJECTED') {
        redirect(`/payment/${registration.access_token}`);
      }
      redirect(`/registration/${registration.access_token}`);
    }
  }

  return (
    <RegistrationStatusClient
      initialCode={cleanCode}
      initialError={
        rawCode
          ? `Pendaftaran dengan kode "${cleanCode}" tidak ditemukan. Pastikan kode registrasi sudah benar.`
          : ''
      }
    />
  );
}
