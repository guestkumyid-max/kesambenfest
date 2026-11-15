'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { AdminSidebar } from '@/components/admin-sidebar';
import { Menu } from 'lucide-react';

export function AdminLayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/admin/login';
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Close mobile sidebar on route change
  useEffect(() => {
    const timer = setTimeout(() => setSidebarOpen(false), 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  // Do not render admin sidebar and header on login page
  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-[#111220] text-[#e2e1f5] flex">
      {/* Responsive Admin Sidebar (Drawer on mobile, pinned on desktop) */}
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0 w-full">
        {/* Admin Top Header */}
        <header className="h-16 sm:h-20 bg-[#0c0d1b]/95 backdrop-blur-md border-b border-[#282938] px-4 sm:px-6 lg:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            {/* Mobile Hamburger Menu Toggle */}
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg bg-[#1d1e2d] border border-[#282938] text-white hover:text-[#b0f032] hover:border-[#b0f032]/40 transition-colors cursor-pointer"
              aria-label="Buka menu navigasi"
            >
              <Menu className="w-5 h-5" />
            </button>

            <span className="px-2 sm:px-2.5 py-1 rounded-[2px] bg-[#b0f032]/10 border border-[#b0f032]/30 text-[#b0f032] text-[10px] sm:text-xs font-bold uppercase tracking-wider font-label-caps flex items-center gap-1.5 whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-[#b0f032] animate-pulse" />
              KESAMBEN FEST <span className="hidden sm:inline">{'// RACE DESK'}</span>
            </span>

            <span className="hidden md:inline text-xs text-[#464651]">|</span>
            <span className="hidden md:inline text-xs text-[#c7c5d3] font-body truncate max-w-xs xl:max-w-md">
              Sistem Manajemen Pendaftaran & Verifikasi BIB
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2.5 sm:gap-3 pl-3 sm:pl-4 border-l border-[#282938]">
              <div className="w-7 h-7 sm:w-8 h-8 rounded-[2px] bg-[#b0f032] text-[#233600] flex items-center justify-center font-black text-xs font-heading shrink-0 shadow-[0_0_10px_rgba(176,240,50,0.3)]">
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
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto min-w-0 max-w-full">
          {children}
        </main>
      </div>
    </div>
  );
}
