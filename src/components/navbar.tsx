'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Search, Menu, X, ArrowRight, User } from 'lucide-react';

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
          <div className="h-11 sm:h-12 px-2 py-1 bg-white rounded-lg shadow-sm flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
            <img
              src={logoUrl && !logoUrl.includes('images.unsplash.com') ? logoUrl : '/images/logo-run-on-sunday.png'}
              alt={eventName || 'Run On Sunday 5K - Kesamben Fest'}
              width={160}
              height={48}
              decoding="async"
              className="h-full w-auto object-contain"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-heading text-xl sm:text-2xl font-black uppercase tracking-wider text-white whitespace-nowrap">
              KESAMBENFEST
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
            href="/#races"
            className="hidden lg:inline-flex items-center justify-center bg-[#b0f032] text-[#233600] font-heading text-lg font-black tracking-wider uppercase px-5 sm:px-6 py-2 rounded-[2px] transition-transform duration-150 hover:-translate-y-0.5 shadow-[0_4px_16px_rgba(176,240,50,0.3)] hover:bg-[#b6f638]"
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

          <div className="pt-2">
            <Link
              href="/#races"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center bg-[#b0f032] text-[#233600] font-heading text-base font-black tracking-wider uppercase py-3 rounded-[2px] shadow-[0_4px_16px_rgba(176,240,50,0.3)] hover:bg-[#b6f638] transition-colors"
            >
              Daftar Sekarang
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
