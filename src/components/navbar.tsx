'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Flame, Search, Menu, X, Shield, ArrowRight, User } from 'lucide-react';

interface NavbarProps {
  eventName?: string;
  logoUrl?: string;
}

export function Navbar({ eventName, logoUrl }: NavbarProps = {}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0c0d1b]/95 backdrop-blur-xl border-b border-[#282938] shadow-[0_4px_24px_rgba(0,0,0,0.4)]'
          : 'bg-[#0c0d1b]/80 backdrop-blur-md border-b border-[#282938]/40'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          {logoUrl ? (
            <div className="h-10 max-w-[140px] flex items-center justify-center p-1 bg-white/95 rounded-md shadow-sm group-hover:scale-105 transition-transform">
              <img src={logoUrl} alt={eventName || 'Logo Event'} className="max-h-full max-w-full object-contain" />
            </div>
          ) : (
            <div className="w-9 h-9 rounded-sm bg-[#b0f032] flex items-center justify-center text-[#233600] font-black shadow-[0_0_15px_rgba(176,240,50,0.35)] group-hover:scale-105 transition-transform">
              <Flame className="w-5 h-5 fill-current stroke-[2.5]" />
            </div>
          )}
          <div className="flex items-center gap-2">
            <span className="font-heading text-xl sm:text-2xl font-black uppercase tracking-wider text-white max-w-[200px] sm:max-w-none truncate">
              {eventName || 'KESAMBEN FEST'}
            </span>
            <span className="hidden sm:inline-block font-label-caps text-[10px] uppercase px-2 py-0.5 rounded-[2px] bg-[#04045e] text-[#bfc2ff] border border-[#bfc2ff]/20 font-bold">
              RUN ON SUNDAY 5K
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links (Space Grotesk) */}
        <nav className="hidden lg:flex items-center gap-8 text-xs font-semibold uppercase tracking-wider text-[#c7c5d3]">
          <Link href="/#races" className="hover:text-[#b0f032] transition-colors py-1">
            Kategori 5K
          </Link>
          <Link href="/#route" className="hover:text-[#b0f032] transition-colors py-1">
            Rute 5K
          </Link>
          <Link href="/#loot" className="hover:text-[#b0f032] transition-colors py-1">
            Fasilitas Peserta
          </Link>
          <Link href="/#partners" className="hover:text-[#b0f032] transition-colors py-1">
            Pendukung Acara
          </Link>
          <Link href="/registration/status" className="hover:text-[#b0f032] transition-colors flex items-center gap-1.5 py-1">
            <Search className="w-3.5 h-3.5 text-[#b0f032]" />
            Cek Status Tiket
          </Link>
        </nav>

        {/* Action CTAs */}
        <div className="flex items-center gap-3">
          <Link
            href="/admin/login"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] bg-[#191a29] border border-[#282938] hover:border-[#b0f032]/40 text-[#c7c5d3] hover:text-white text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <Shield className="w-3.5 h-3.5 text-[#b0f032]" />
            <span className="hidden xl:inline">Portal</span> Panitia
          </Link>

          <Link
            href="/#races"
            className="inline-flex items-center justify-center bg-[#b0f032] text-[#233600] font-heading text-lg font-black tracking-wider uppercase px-5 sm:px-6 py-2 rounded-[2px] transition-transform duration-150 hover:-translate-y-0.5 shadow-[0_4px_16px_rgba(176,240,50,0.3)] hover:bg-[#b6f638]"
          >
            Daftar Sekarang
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#c7c5d3] hover:text-white rounded focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-[#b0f032]" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0c0d1b] border-b border-[#282938] px-4 pt-3 pb-6 space-y-3">
          <Link
            href="/#races"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-bold uppercase tracking-wider text-[#e2e1f5] hover:text-[#b0f032]"
          >
            Kategori 5K
          </Link>
          <Link
            href="/#route"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-bold uppercase tracking-wider text-[#e2e1f5] hover:text-[#b0f032]"
          >
            Rute 5K
          </Link>
          <Link
            href="/#loot"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-bold uppercase tracking-wider text-[#e2e1f5] hover:text-[#b0f032]"
          >
            Fasilitas Peserta
          </Link>
          <Link
            href="/#partners"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-bold uppercase tracking-wider text-[#e2e1f5] hover:text-[#b0f032]"
          >
            Pendukung Acara
          </Link>
          <Link
            href="/registration/status"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-bold uppercase tracking-wider text-[#e2e1f5] hover:text-[#b0f032] flex items-center gap-2"
          >
            <Search className="w-4 h-4 text-[#b0f032]" />
            Cek Status Pendaftaran & Tiket
          </Link>
          <div className="pt-2 border-t border-[#282938]">
            <Link
              href="/admin/login"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 bg-[#191a29] border border-[#282938] text-center text-xs font-bold uppercase tracking-wider text-white block rounded-[2px]"
            >
              Login Dashboard Panitia
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
