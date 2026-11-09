import { dataService } from '@/lib/data-service';
import { BankAccountsClient } from './bank-accounts-client';

export default async function AdminBankAccountsPage() {
  const bankAccounts = await dataService.getBankAccounts();

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-white font-heading uppercase tracking-tight">
          Manajemen Rekening Pembayaran
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Atur informasi rekening bank resmi, nomor rekening, atas nama, dan logo bank untuk metode transfer.
        </p>
      </div>

      <BankAccountsClient initialBankAccounts={bankAccounts} />
    </div>
  );
}
