'use client';

import { usePathname } from 'next/navigation';
import { AdminSidebar } from '@/components/admin-sidebar';

export function AdminLayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/admin/login';

  // Do not render admin sidebar and header on login page
  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-[#111220] text-[#e2e1f5] flex">
      <AdminSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        {/* Admin Top Header */}
        <header className="h-20 bg-[#0c0d1b]/95 backdrop-blur-md border-b border-[#282938] px-6 sm:px-8 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded-[2px] bg-[#b0f032]/10 border border-[#b0f032]/30 text-[#b0f032] text-xs font-bold uppercase tracking-wider font-label-caps flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#b0f032] animate-pulse" />
              KESAMBEN FEST // RACE DESK LIVE
            </span>
            <span className="hidden sm:inline text-xs text-[#464651]">|</span>
            <span className="hidden sm:inline text-xs text-[#c7c5d3] font-body-sm">
              Sistem Manajemen Pendaftaran & Verifikasi BIB
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 pl-4 border-l border-[#282938]">
              <div className="w-8 h-8 rounded-[2px] bg-[#b0f032] text-[#233600] flex items-center justify-center font-black text-xs font-heading">
                AD
              </div>
              <div className="hidden sm:block text-left">
                <div className="text-xs font-bold text-white uppercase tracking-wider font-heading leading-tight">
                  Admin Panitia
                </div>
                <div className="text-[10px] text-[#918f9c] font-mono">admin@kesambenfest.my.id</div>
              </div>
            </div>
          </div>
        </header>

        {/* Content Viewport */}
        <main className="flex-1 p-6 sm:p-8 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}

