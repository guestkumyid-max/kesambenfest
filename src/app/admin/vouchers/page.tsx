import { dataService } from '@/lib/data-service';
import { VouchersClient } from './vouchers-client';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function AdminVouchersPage() {
  const vouchers = await dataService.getVouchers();

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-white font-heading uppercase tracking-tight">
          Manajemen Voucher & Kode Promo
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Atur kode promo, besaran diskon, minimum pembelian, batas kuota, dan masa berlaku voucher.
        </p>
      </div>

      <VouchersClient initialVouchers={vouchers} />
    </div>
  );
}
