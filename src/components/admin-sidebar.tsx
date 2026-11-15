'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  ClipboardList,
  Users,
  Ticket,
  CreditCard,
  Image as ImageIcon,
  Tag,
  Settings,
  Mail,
  Flame,
  LogOut,
  ExternalLink,
  Loader2,
  X,
} from 'lucide-react';

interface AdminSidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function AdminSidebar({ isOpen = false, onClose }: AdminSidebarProps) {
  const pathname = usePathname();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await fetch('/api/admin/auth/logout', { method: 'POST' });
    } catch {
      // ignore
    } finally {
      window.location.href = '/admin/login';
    }
  };

  const menuItems = [
    { href: '/admin/dashboard', label: 'Overview Statistik', icon: LayoutDashboard },
    { href: '/admin/registrations', label: 'Data Pendaftaran', icon: ClipboardList },
    { href: '/admin/participants', label: 'Master Peserta & BIB', icon: Users },
    { href: '/admin/packages', label: 'Kelola Paket Tiket', icon: Ticket },
    { href: '/admin/bank-accounts', label: 'Rekening Pembayaran', icon: CreditCard },
    { href: '/admin/vouchers', label: 'Voucher & Promo', icon: Tag },
    { href: '/admin/media-partners', label: 'Sponsor & Media', icon: ImageIcon },
    { href: '/admin/settings', label: 'Pengaturan Event', icon: Settings },
    { href: '/admin/email-logs', label: 'Log Email Resend', icon: Mail },
  ];

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/75 backdrop-blur-sm z-40 lg:hidden transition-opacity"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-[#0c0d1b] border-r border-[#282938] flex flex-col h-full transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:h-screen lg:sticky lg:top-0 lg:w-64 shrink-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 sm:h-20 px-5 sm:px-6 flex items-center justify-between border-b border-[#282938]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-[2px] bg-[#b0f032] flex items-center justify-center text-[#233600] font-black shadow-[0_0_15px_rgba(176,240,50,0.3)] shrink-0">
              <Flame className="w-5 h-5 fill-current stroke-[2.5]" />
            </div>
            <div>
              <span className="font-heading text-lg sm:text-xl font-black uppercase tracking-wider text-white flex items-center gap-1.5 leading-tight">
                KESAMBEN <span className="text-[#b0f032]">FEST</span>
              </span>
              <span className="font-label-caps text-[9px] sm:text-[10px] text-[#918f9c] tracking-widest uppercase block">
                RACE CONTROL // PRO
              </span>
            </div>
          </div>

          {/* Close button for Mobile */}
          <button
            type="button"
            onClick={onClose}
            className="lg:hidden p-2 rounded-lg text-[#918f9c] hover:text-white hover:bg-[#1d1e2d] transition-colors cursor-pointer"
            aria-label="Tutup menu navigasi"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation List */}
        <div className="flex-1 py-4 sm:py-6 px-3 space-y-1 overflow-y-auto">
          <div className="px-3 pb-2 font-label-caps text-[10px] font-bold uppercase tracking-wider text-[#918f9c]">
            KONTROL OPERASIONAL
          </div>
          {menuItems.map(item => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href ||
              (item.href !== '/admin/dashboard' && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-[4px] text-xs font-semibold uppercase tracking-wider transition-all ${
                  isActive
                    ? 'bg-[#b0f032]/10 text-[#b0f032] border border-[#b0f032]/40 font-bold shadow-[0_0_12px_rgba(176,240,50,0.15)]'
                    : 'text-[#c7c5d3] hover:text-white hover:bg-[#1d1e2d]'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#b0f032]' : 'text-[#918f9c]'}`} />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Footer User & External Link */}
        <div className="p-4 border-t border-[#282938] space-y-2 bg-[#090a16]">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between px-3 py-2 text-xs text-[#c7c5d3] hover:text-white rounded-[2px] hover:bg-[#1d1e2d] transition-colors"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5 text-[#b0f032] shrink-0" />
              Website Publik
            </span>
            <span className="font-label-caps text-[9px] text-[#b0f032] bg-[#b0f032]/10 px-2 py-0.5 rounded-[2px]">
              LIVE
            </span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="w-full flex items-center gap-2 px-3 py-2 text-xs text-[#ffb4ab] hover:text-white rounded-[2px] hover:bg-rose-500/10 transition-colors cursor-pointer text-left disabled:opacity-50"
          >
            {loggingOut ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
            ) : (
              <LogOut className="w-3.5 h-3.5 shrink-0" />
            )}
            <span>{loggingOut ? 'Mengakhiri Sesi...' : 'Keluar (Logout)'}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
