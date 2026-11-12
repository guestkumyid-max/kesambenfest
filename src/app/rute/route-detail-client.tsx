'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  MapPin,
  Clock,
  Download,
  Maximize2,
  X,
  ExternalLink,
  ChevronRight,
  Shield,
  Droplets,
  Share2,
  Check,
} from 'lucide-react';
import type { EventInfo } from '@/lib/types';

interface RouteDetailClientProps {
  event: EventInfo;
}

export function RouteDetailClient({ event }: RouteDetailClientProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const routeImage = '/images/rute-5k-kesamben.jpg';
  const mapsUrl =
    event.maps_url ||
    'https://www.google.com/maps/search/?api=1&query=SMK+Pemuda+3+Kesamben+Blitar';

  const handleShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'Peta Rute 5K — Run On Sunday Kesamben Fest 2026',
          text: 'Peta rute resmi 5K Run On Sunday Kesamben Fest. Start & finish di SMK Pemuda 3 Kesamben.',
          url: window.location.href,
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Back Link */}
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[#918f9c] hover:text-white transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>Kembali ke Beranda</span>
        </Link>
      </div>

      {/* Header Block */}
      <div className="border-b border-white/10 pb-8 mb-10">
        <div className="inline-block text-xs font-semibold uppercase tracking-wider text-[#b0f032] mb-3">
          Panduan Lintasan Resmi
        </div>
        <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white font-heading">
          Peta Rute 5K Kesamben Fest
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#c7c5d3] max-w-2xl leading-relaxed">
          Lintasan datar melintasi kawasan pemukiman dan pepohonan asri Kecamatan Kesamben. Ramah bagi pelari pemula, komunitas, dan keluarga.
        </p>

        {/* Quick Stats Ribbon */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mt-8 pt-6 border-t border-white/5">
          <div className="p-4 rounded-lg bg-[#141523] border border-white/5">
            <span className="block text-xs uppercase tracking-wider text-[#918f9c]">Jarak Total</span>
            <span className="text-2xl font-black text-white font-heading mt-0.5 block">5.0 KM</span>
          </div>
          <div className="p-4 rounded-lg bg-[#141523] border border-white/5">
            <span className="block text-xs uppercase tracking-wider text-[#918f9c]">Waktu Start</span>
            <span className="text-2xl font-black text-[#b0f032] font-heading mt-0.5 block">05:30 WIB</span>
          </div>
          <div className="p-4 rounded-lg bg-[#141523] border border-white/5">
            <span className="block text-xs uppercase tracking-wider text-[#918f9c]">Start & Finish</span>
            <span className="text-lg sm:text-xl font-bold text-white font-heading mt-1 block truncate">
              SMK Pemuda 3
            </span>
          </div>
        </div>
      </div>

      {/* Main 2-Column Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Column: Map Viewer (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative rounded-2xl overflow-hidden bg-[#0d0e17] border border-white/10 shadow-2xl">
            {/* Action Bar Floating on Top of Map */}
            <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
              <button
                onClick={() => setLightboxOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0c0d1b]/90 hover:bg-[#1d1e2d] backdrop-blur-md border border-white/15 text-xs font-semibold text-white transition-colors cursor-pointer shadow-lg"
                title="Perbesar Peta"
              >
                <Maximize2 className="w-3.5 h-3.5 text-white" />
                <span className="hidden sm:inline">Perbesar</span>
              </button>
              <a
                href={routeImage}
                download="Rute-5K-Run-On-Sunday-Kesamben.jpg"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0c0d1b]/90 hover:bg-[#1d1e2d] backdrop-blur-md border border-white/15 text-xs font-semibold text-white transition-colors shadow-lg"
                title="Unduh Gambar Peta"
              >
                <Download className="w-3.5 h-3.5 text-white" />
                <span className="hidden sm:inline">Unduh</span>
              </a>
              <button
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0c0d1b]/90 hover:bg-[#1d1e2d] backdrop-blur-md border border-white/15 text-xs font-semibold text-white transition-colors cursor-pointer shadow-lg"
                title="Bagikan Tautan"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#b0f032]" />
                    <span className="text-[#b0f032]">Tersalin</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5 text-white" />
                    <span className="hidden sm:inline">Bagikan</span>
                  </>
                )}
              </button>
            </div>

            {/* Clickable Map Display */}
            <div
              onClick={() => setLightboxOpen(true)}
              className="cursor-zoom-in group relative"
            >
              <img
                src={routeImage}
                alt="Peta Rute 5K Run On Sunday Kesamben Fest"
                className="w-full h-auto object-cover max-h-[720px] transition-transform duration-300 group-hover:scale-[1.01]"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="px-4 py-2 rounded-lg bg-black/80 backdrop-blur-sm text-xs font-medium text-white border border-white/20">
                  Klik untuk melihat ukuran penuh
                </span>
              </div>
            </div>

            {/* Caption bar */}
            <div className="p-4 bg-[#141523] border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#918f9c]">
              <span>Titik Start & Finish: SMK Pemuda 3 Kesamben, Kec. Kesamben, Kab. Blitar</span>
              <span className="text-white font-medium">Panjang lintasan: 5.0 KM</span>
            </div>
          </div>
        </div>

        {/* Right Column: Information & Timeline Guide (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Card: Info Acara & Titik Kumpul */}
          <div className="p-6 rounded-2xl bg-[#141523] border border-white/5 space-y-4">
            <h2 className="text-lg font-bold text-white uppercase tracking-tight font-heading">
              Informasi Pelaksanaan
            </h2>

            <div className="space-y-3 text-xs sm:text-sm text-[#c7c5d3]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#b0f032] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">Lokasi Start & Finish</span>
                  <span>SMK Pemuda 3 Kesamben, Kabupaten Blitar</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#b0f032] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">Jadwal Start (Gun Time)</span>
                  <span>Pukul 05:30 WIB (Peserta diharapkan hadir pukul 05:00 WIB)</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Droplets className="w-4 h-4 text-[#b0f032] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">Pos Hidrasi (Water Station)</span>
                  <span>Tersedia air mineral & minuman isotonik di KM 2.5 dan Garis Finish</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Shield className="w-4 h-4 text-[#b0f032] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">Format Lomba</span>
                  <span>Fun Run 5K — Tanpa batas waktu (Cut Off Time), santai untuk semua usia</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold text-white border border-white/10 transition-colors"
              >
                <span>Buka Titik Lokasi di Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Card: Tahapan Lintasan (Milestone Timeline) */}
          <div className="p-6 rounded-2xl bg-[#141523] border border-white/5 space-y-4">
            <h2 className="text-lg font-bold text-white uppercase tracking-tight font-heading">
              Rincian Jalur Lintasan
            </h2>

            <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[2px] before:bg-white/10">
              {/* Point 1: 0 KM Start */}
              <div className="relative">
                <span className="absolute -left-6 top-1.5 w-2 h-2 rounded-full bg-[#b0f032] ring-4 ring-[#141523]" />
                <div className="flex items-center justify-between text-xs text-[#918f9c] mb-0.5">
                  <span className="font-semibold text-[#b0f032]">0 KM</span>
                  <span>Garis Start</span>
                </div>
                <h3 className="text-sm font-bold text-white">Start — SMK Pemuda 3 Kesamben</h3>
                <p className="text-xs text-[#c7c5d3] mt-0.5">
                  Pelepasan resmi seluruh peserta lari tepat pukul 05:30 WIB.
                </p>
              </div>

              {/* Point 2: 2.5 KM Tim Medis */}
              <div className="relative">
                <span className="absolute -left-6 top-1.5 w-2 h-2 rounded-full bg-[#b0f032] ring-4 ring-[#141523]" />
                <div className="flex items-center justify-between text-xs text-[#918f9c] mb-0.5">
                  <span className="font-semibold text-[#b0f032]">2.5 KM</span>
                  <span>Tim Medis & Hidrasi</span>
                </div>
                <h3 className="text-sm font-bold text-white">Pos Tim Medis & Water Station</h3>
                <p className="text-xs text-[#c7c5d3] mt-0.5">
                  Pos tim medis siaga darurat serta pengisian cairan dengan air mineral dan minuman isotonik.
                </p>
              </div>

              {/* Point 3: 5 KM Finish */}
              <div className="relative">
                <span className="absolute -left-6 top-1.5 w-2 h-2 rounded-full bg-[#b0f032] ring-4 ring-[#141523]" />
                <div className="flex items-center justify-between text-xs text-[#918f9c] mb-0.5">
                  <span className="font-semibold text-[#b0f032]">5 KM</span>
                  <span>Garis Akhir</span>
                </div>
                <h3 className="text-sm font-bold text-white">Finish — SMK Pemuda 3 Kesamben</h3>
                <p className="text-xs text-[#c7c5d3] mt-0.5">
                  Garis akhir lomba, pengalungan Medali Finisher 3D, refreshment, dan layanan cuci sepatu gratis.
                </p>
              </div>
            </div>
          </div>

          {/* Registration CTA Banner */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-[#1a1b2e] to-[#121320] border border-[#b0f032]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-wider text-[#b0f032] font-semibold block">
                Pendaftaran Masih Dibuka
              </span>
              <h3 className="text-base font-bold text-white mt-1">
                Amankan Slot Lari Kamu Sekarang
              </h3>
            </div>
            <Link
              href="/#races"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#b0f032] hover:bg-[#b6f638] text-xs font-black text-[#1a2e05] uppercase tracking-wider transition-colors shrink-0"
            >
              <span>Pesan Tiket</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxOpen(false)}
        >
          {/* Lightbox Controls */}
          <div
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex items-center gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <a
              href={routeImage}
              download="Rute-5K-Run-On-Sunday-Kesamben.jpg"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white border border-white/10 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Unduh</span>
            </a>
            <button
              onClick={() => setLightboxOpen(false)}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="relative max-w-5xl max-h-[90vh] w-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={routeImage}
              alt="Peta Rute 5K Kesamben Fest"
              className="max-h-[90vh] max-w-full object-contain rounded-xl shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}
