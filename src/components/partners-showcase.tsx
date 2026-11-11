'use client';

import React from 'react';
import { ExternalLink } from 'lucide-react';
import type { MediaPartner } from '@/lib/types';

interface PartnersShowcaseProps {
  partners?: MediaPartner[];
}

export function PartnersShowcase({ partners = [] }: PartnersShowcaseProps) {
  // Separate dynamic partners from database if any
  const dbSponsors = partners.filter((p) => p.type === 'SPONSOR');
  const dbMedia = partners.filter((p) => p.type === 'MEDIA_PARTNER');
  const dbCommunity = partners.filter((p) => p.type === 'COMMUNITY_PARTNER');

  return (
    <section
      id="partners"
      className="w-full relative py-16 sm:py-24 overflow-hidden select-none"
      style={{
        backgroundColor: '#ffcae9ff',
        backgroundImage:
          'radial-gradient(circle at 50% 0%, rgba(255, 255, 255, 0.18) 0%, transparent 60%), radial-gradient(circle at 50% 100%, rgba(0, 0, 0, 0.15) 0%, transparent 50%)',
      }}
    >
      {/* Decorative Subtle Halftone / Athletic Grid overlay */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(rgba(0, 0, 0, 0.4) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ========================================================================= */}
        {/* SECTION 1: DISPONSORI OLEH */}
        {/* ========================================================================= */}
        <div className="text-center mb-10 sm:mb-14">
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-[#ff2d78] inline-block font-heading"
            style={{
              textShadow: '0 1px 0 rgba(255,255,255,0.25)',
              letterSpacing: '-0.02em',
            }}
          >
            DISPONSORI OLEH
          </h2>
          <div className="w-16 h-1 bg-[#ff2d78] mx-auto mt-2 rounded-full opacity-30" />
        </div>

        {/* Tier 1 Sponsors: Major / Main Sponsors */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 md:gap-14 mb-8 sm:mb-12">
          {/* 1. balé by btn */}
          <div className="group flex items-center justify-center p-3 transition-transform duration-300 hover:scale-105">
            <div className="flex flex-col items-center">
              <span className="font-heading font-black text-2xl sm:text-3xl tracking-tight text-[#c8102e] lowercase leading-none">
                balé
              </span>
              <span className="text-[10px] sm:text-xs font-bold tracking-wider text-[#002f6c] uppercase">
                by btn
              </span>
            </div>
          </div>

          {/* 2. NAVAPARK */}
          <div className="group flex items-center justify-center p-3 transition-transform duration-300 hover:scale-105">
            <div className="flex items-center gap-2">
              <div className="w-5 h-8 border-l-2 border-r-2 border-amber-900/60 rounded-full rotate-12" />
              <div className="flex flex-col">
                <span className="font-serif font-black text-xl sm:text-2xl tracking-[0.2em] text-[#0a0b14] uppercase leading-none">
                  NAVAPARK
                </span>
                <span className="text-[8px] sm:text-[9px] font-sans font-semibold tracking-[0.3em] text-[#0a0b14]/75 uppercase">
                  HIGHER LIVING
                </span>
              </div>
            </div>
          </div>

          {/* 3. Telkomsel Halo */}
          <div className="group flex items-center justify-center p-3 transition-transform duration-300 hover:scale-105">
            <div className="flex flex-col items-center">
              <span className="text-[10px] sm:text-xs font-bold text-[#c8102e] tracking-tight">
                Telkomsel
              </span>
              <span className="font-heading font-black text-2xl sm:text-3xl text-[#c8102e] leading-none tracking-tight">
                Halo
              </span>
            </div>
          </div>

          {/* 4. AUTHENTICITY */}
          <div className="group flex items-center justify-center p-3 transition-transform duration-300 hover:scale-105">
            <div className="flex items-center">
              <span className="font-heading font-black text-xl sm:text-2xl md:text-3xl tracking-widest text-[#003882] uppercase">
                AUTHENTI
              </span>
              <span className="w-5 h-7 border-4 border-[#c8102e] rounded-full -ml-0.5 mr-0.5 inline-block" />
              <span className="font-heading font-black text-xl sm:text-2xl md:text-3xl tracking-widest text-[#003882] uppercase">
                ITY
              </span>
            </div>
          </div>
        </div>

        {/* Tier 2 Sponsors: Supporting Sponsors */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8 max-w-5xl mx-auto mb-6">
          {/* COMBI Herbal */}
          <div className="bg-[#facc15] text-[#1e3a10] px-3 py-1 rounded-full font-black text-xs sm:text-sm tracking-tight border border-amber-400 shadow-sm hover:scale-105 transition-transform">
            COMBI <span className="font-serif italic font-normal text-[10px]">Herbal</span>
          </div>

          {/* COMBI Red */}
          <div className="bg-[#dc2626] text-white px-3.5 py-1 rounded-full font-black text-xs sm:text-sm tracking-tight border border-red-500 shadow-sm hover:scale-105 transition-transform">
            COMBI
          </div>

          {/* Floridina */}
          <div className="text-[#047857] font-serif font-black italic text-base sm:text-lg tracking-tight hover:scale-105 transition-transform flex items-center gap-1">
            <span>Floridina</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#f97316]" />
          </div>

          {/* Mie Sedaap */}
          <div className="text-[#b91c1c] font-black italic text-base sm:text-lg tracking-tighter hover:scale-105 transition-transform">
            <span className="text-[10px] block not-italic font-bold text-[#b91c1c] leading-none">Mie</span>
            Sedaap
          </div>

          {/* L'Eminence */}
          <div className="flex flex-col items-center text-[#78350f] hover:scale-105 transition-transform">
            <span className="text-xs">✦ ✦ ✦</span>
            <span className="font-serif tracking-widest text-xs sm:text-sm font-bold uppercase">
              L'Eminence
            </span>
          </div>

          {/* SE'INDONESIA */}
          <div className="bg-[#b91c1c] text-white px-2.5 py-0.5 font-black text-xs sm:text-sm tracking-wider uppercase rotate-[-3deg] hover:scale-105 transition-transform shadow-sm">
            SE'INDONESIA
          </div>

          {/* AQUA */}
          <div className="flex items-center gap-1 bg-white/80 backdrop-blur-sm px-2.5 py-1 rounded-md text-[#0284c7] font-black text-sm sm:text-base tracking-widest uppercase hover:scale-105 transition-transform shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-[#0284c7] to-[#38bdf8]" />
            AQUA
          </div>

          {/* O'live Milk */}
          <div className="text-[#0369a1] font-bold text-xs sm:text-sm flex flex-col items-center leading-tight hover:scale-105 transition-transform">
            <span>O'live</span>
            <span className="font-black text-sm sm:text-base">Milk</span>
          </div>

          {/* NUTRIVE Benecol */}
          <div className="text-[#991b1b] flex flex-col items-center text-[10px] sm:text-xs font-bold hover:scale-105 transition-transform">
            <span className="text-[9px] uppercase tracking-widest">NUTRIVE</span>
            <span className="font-serif font-black text-xs sm:text-sm italic">Benecol</span>
          </div>

          {/* Hydro Coco */}
          <div className="bg-[#ea580c] text-yellow-100 px-2.5 py-0.5 rounded font-black italic text-xs sm:text-sm tracking-tight hover:scale-105 transition-transform shadow-sm">
            Hydro Coco
          </div>

          {/* Habitat */}
          <div className="text-[#15803d] font-black text-sm sm:text-base tracking-tight hover:scale-105 transition-transform">
            Habitat
          </div>
        </div>

        {/* Dynamic Database Sponsors (if admin added any) */}
        {dbSponsors.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-6 mt-6 pt-6 border-t border-black/15">
            {dbSponsors.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-center p-2 rounded-lg bg-white/90 backdrop-blur-sm shadow-md hover:scale-105 transition-transform"
              >
                {item.logo_url ? (
                  <img
                    src={item.logo_url}
                    alt={item.name}
                    className="max-h-12 w-auto object-contain"
                  />
                ) : (
                  <span className="font-heading font-black text-sm uppercase text-[#0a0b14] px-3 py-1">
                    {item.name}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Subtle Horizontal Divider */}
        <div className="w-full max-w-3xl mx-auto h-[1.5px] bg-gradient-to-r from-transparent via-[#0a0b14]/25 to-transparent my-12 sm:my-16" />

        {/* ========================================================================= */}
        {/* SECTION 2: REKANAN MEDIA */}
        {/* ========================================================================= */}
        <div className="text-center mb-10 sm:mb-12">
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-[#ff2d78] inline-block font-heading"
            style={{
              textShadow: '0 1px 0 rgba(255,255,255,0.25)',
              letterSpacing: '-0.02em',
            }}
          >
            REKANAN MEDIA
          </h2>
          <div className="w-16 h-1 bg-[#ff2d78] mx-auto mt-2 rounded-full opacity-30" />
        </div>

        {/* Media Partners Grid / Flowing rows matching reference image */}
        <div className="space-y-6 sm:space-y-8 max-w-5xl mx-auto">
          {/* Row 1: Radio & Youth Media */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-7">
            {/* ARDAN */}
            <div className="bg-[#facc15] text-[#0a0b14] px-2 py-0.5 rounded-[2px] font-black text-xs sm:text-sm tracking-tighter border border-black flex flex-col items-center leading-none hover:scale-105 transition-transform shadow-sm">
              <span className="text-[13px] font-black">ARDAN</span>
              <span className="text-[8px] font-bold">105.9 FM BANDUNG</span>
            </div>

            {/* BRADIO */}
            <div className="bg-[#1e293b] text-yellow-400 px-2.5 py-0.5 rounded-[2px] font-black text-xs sm:text-sm tracking-tight border border-black flex flex-col items-center leading-none hover:scale-105 transition-transform shadow-sm">
              <span className="text-[13px] font-black">B RADIO</span>
              <span className="text-[8px] text-white font-medium">95.6 FM BANDUNG</span>
            </div>

            {/* BANDUNG KONSER */}
            <div className="flex flex-col items-center text-[#0a0b14] hover:scale-105 transition-transform leading-none">
              <svg className="w-7 h-4 fill-current mb-0.5" viewBox="0 0 40 20">
                <path d="M0 18 L10 2 L20 18 L30 2 L40 18 Z" opacity="0.6" />
                <path d="M20 2 L20 18 M10 2 L10 18 M30 2 L30 18" stroke="currentColor" strokeWidth="2" />
              </svg>
              <span className="font-heading font-black text-[11px] sm:text-xs tracking-tight uppercase">
                BANDUNG KONSER
              </span>
            </div>

            {/* Consumed */}
            <span className="font-serif font-black italic text-sm sm:text-base text-[#0a0b14] hover:scale-105 transition-transform">
              Consumed
            </span>

            {/* CRETIVOX */}
            <span className="font-heading font-black text-sm sm:text-base tracking-widest text-[#0a0b14] uppercase hover:scale-105 transition-transform">
              CRETIVOX
            </span>

            {/* detikjabar */}
            <div className="text-[#0284c7] font-black text-xs sm:text-sm tracking-tight flex items-center gap-0.5 hover:scale-105 transition-transform">
              <span>detik</span>
              <span className="text-[#0a0b14]">jabar</span>
            </div>

            {/* EVENTORI VIEW */}
            <div className="flex items-center gap-1 text-[#8b5cf6] font-black text-xs sm:text-sm hover:scale-105 transition-transform">
              <span className="font-black text-base">V</span>
              <span className="text-[10px] text-[#0a0b14] font-bold leading-none">
                EVENTORI<br />VIEW
              </span>
            </div>

            {/* Gen 103.1 FM */}
            <div className="flex items-center gap-1 text-[#0a0b14] hover:scale-105 transition-transform">
              <span className="w-4 h-4 rounded-full bg-yellow-400 border border-black flex items-center justify-center text-[9px] font-bold">
                ☺
              </span>
              <span className="font-heading font-black text-xs sm:text-sm">
                Gen <span className="text-[9px] font-bold">103.1 FM</span>
              </span>
            </div>

            {/* GIRLS BEYOND */}
            <span className="font-serif font-bold text-xs sm:text-sm tracking-wider text-[#0a0b14] uppercase hover:scale-105 transition-transform">
              GIRLS BEYOND
            </span>
          </div>

          {/* Row 2: Digital Portals & Pop Culture */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8">
            {/* hai */}
            <div className="w-8 h-8 rounded-full bg-[#991b1b] text-white flex items-center justify-center font-serif font-black italic text-sm hover:scale-105 transition-transform shadow-sm">
              hai
            </div>

            {/* INFO KONSER */}
            <div className="bg-[#0a0b14] text-white px-2.5 py-1 rounded-[2px] font-heading font-black text-xs sm:text-sm tracking-wider uppercase hover:scale-105 transition-transform shadow-sm">
              INFO KONSER
            </div>

            {/* INFO PENSI */}
            <div className="text-[#0a0b14] font-black text-xs sm:text-sm flex items-center gap-1 hover:scale-105 transition-transform">
              <span className="text-[#38bdf8] text-base leading-none">▲</span>
              <span>INFO PENSI</span>
            </div>

            {/* infobdg.com */}
            <div className="bg-[#0284c7] text-white px-2.5 py-0.5 rounded-full font-bold text-[11px] sm:text-xs flex items-center gap-1 hover:scale-105 transition-transform shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              infobdg.com
            </div>

            {/* ISWARA */}
            <div className="bg-[#dc2626] text-white px-2 py-0.5 font-black text-xs sm:text-sm uppercase tracking-wider rotate-[-2deg] hover:scale-105 transition-transform shadow-sm">
              ISWARA
            </div>

            {/* KapanLagi */}
            <div className="text-[#ea580c] font-black text-xs sm:text-sm tracking-tight hover:scale-105 transition-transform">
              KapanLagi<span className="text-[10px] text-[#0a0b14]">.com</span>
            </div>

            {/* KOMPAS TV */}
            <div className="text-[#0369a1] font-heading font-black text-xs sm:text-sm tracking-wider uppercase hover:scale-105 transition-transform">
              KOMPAS<span className="text-[#dc2626]">TV</span>
            </div>

            {/* Talks */}
            <div className="text-[#dc2626] font-black text-sm sm:text-base tracking-tight hover:scale-105 transition-transform">
              Talks<span className="text-[9px] align-top">®</span>
            </div>

            {/* MAPLE */}
            <span className="font-heading font-black text-sm sm:text-base tracking-widest text-[#0a0b14] uppercase hover:scale-105 transition-transform">
              MAPLE
            </span>
          </div>

          {/* Row 3: National Media & Entertainment News */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-7">
            {/* Mashable */}
            <div className="bg-[#0284c7] text-white px-2 py-0.5 rounded-[2px] font-black text-xs sm:text-sm hover:scale-105 transition-transform shadow-sm">
              Mashable <span className="text-[8px] uppercase">ID</span>
            </div>

            {/* matamata */}
            <div className="bg-[#facc15] text-[#0a0b14] px-2.5 py-0.5 rounded-full font-black text-xs sm:text-sm tracking-tight border border-black/40 hover:scale-105 transition-transform shadow-sm">
              matamata<span className="text-[9px]">.com</span>
            </div>

            {/* MEDIA INDONESIA */}
            <span className="font-serif font-black text-xs sm:text-sm tracking-widest text-[#0a0b14] uppercase hover:scale-105 transition-transform">
              MEDIA INDONESIA
            </span>

            {/* METRO TV */}
            <div className="flex items-center gap-1 text-[#0369a1] font-heading font-black text-xs sm:text-sm hover:scale-105 transition-transform">
              <span className="w-3 h-3 rounded-full bg-[#0369a1] text-white flex items-center justify-center text-[7px] font-bold">
                M
              </span>
              <span>METRO TV</span>
            </div>

            {/* MUSTANG */}
            <div className="bg-[#4c1d95] text-yellow-300 px-2 py-0.5 rounded font-black text-xs sm:text-sm uppercase tracking-wider hover:scale-105 transition-transform shadow-sm">
              MUSTANG 88 FM
            </div>

            {/* OPPAL */}
            <span className="font-heading font-black text-sm sm:text-base tracking-widest text-[#0284c7] uppercase hover:scale-105 transition-transform">
              OPPAL
            </span>

            {/* OZ RADIO */}
            <div className="flex items-center gap-1 text-[#0a0b14] hover:scale-105 transition-transform">
              <span className="font-black text-base text-[#ea580c]">OZ</span>
              <span className="text-[9px] font-bold leading-none">
                RADIO<br />103.1 FM
              </span>
            </div>
          </div>

          {/* Row 4: Broadcast & Lifestyle Channels */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8">
            {/* suara.com */}
            <div className="text-[#dc2626] font-bold text-xs sm:text-sm hover:scale-105 transition-transform">
              suara<span className="text-[#0a0b14]">.com</span>
            </div>

            {/* THE ROCKIN LIFE */}
            <div className="flex flex-col items-center text-[#0a0b14] font-black text-[10px] sm:text-xs uppercase tracking-wider leading-tight hover:scale-105 transition-transform">
              <span>THE</span>
              <span>ROCKIN LIFE</span>
            </div>

            {/* TRANSTV */}
            <div className="text-[#0284c7] font-black text-sm sm:text-base tracking-wider uppercase flex items-center gap-0.5 hover:scale-105 transition-transform">
              <span>TRANS</span>
              <span className="text-[#0a0b14]">TV</span>
            </div>

            {/* TFR */}
            <span className="font-heading font-black text-base sm:text-lg tracking-widest text-[#003882] uppercase hover:scale-105 transition-transform">
              TFR
            </span>

            {/* UNFRMD */}
            <div className="bg-[#0a0b14] text-white px-2 py-0.5 font-black text-[11px] sm:text-xs tracking-widest uppercase hover:scale-105 transition-transform shadow-sm">
              UN FRMD
            </div>

            {/* URBAN RADIO */}
            <div className="bg-[#15803d] text-white px-2 py-0.5 rounded-[2px] font-bold text-[10px] sm:text-xs tracking-wider uppercase hover:scale-105 transition-transform shadow-sm">
              URBAN RADIO
            </div>

            {/* VINDES. */}
            <div className="flex items-center gap-1 text-[#0a0b14] hover:scale-105 transition-transform">
              <span className="w-3.5 h-3.5 rounded-full bg-[#d946ef] inline-block" />
              <span className="font-heading font-black text-sm sm:text-base uppercase tracking-wider">
                VINDES.
              </span>
            </div>

            {/* VOXLYFE */}
            <span className="font-heading font-black text-sm sm:text-base tracking-wider text-[#0a0b14] uppercase hover:scale-105 transition-transform">
              VOXLYFE
            </span>

            {/* WHAT'S NEW Bandung */}
            <div className="text-[#b91c1c] font-bold text-[11px] sm:text-xs leading-none hover:scale-105 transition-transform">
              <span className="block italic text-[10px]">WHAT'S NEW</span>
              <span className="font-black text-xs sm:text-sm">Bandung</span>
            </div>
          </div>
        </div>

        {/* Dynamic Database Media Partners (if admin added any) */}
        {dbMedia.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-6 mt-8 pt-6 border-t border-black/15">
            {dbMedia.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-center p-2 rounded-lg bg-white/90 backdrop-blur-sm shadow-md hover:scale-105 transition-transform"
              >
                {item.logo_url ? (
                  <img
                    src={item.logo_url}
                    alt={item.name}
                    className="max-h-10 w-auto object-contain"
                  />
                ) : (
                  <span className="font-heading font-black text-xs uppercase text-[#0a0b14] px-3 py-1">
                    {item.name}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Dynamic Community Partners (if any) */}
        {dbCommunity.length > 0 && (
          <div className="mt-12 text-center">
            <span className="font-label-caps text-xs uppercase tracking-widest text-black/70 font-bold block mb-4">
              KOMUNITAS PENDUKUNG
            </span>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {dbCommunity.map((item) => (
                <div
                  key={item.id}
                  className="bg-black/10 text-[#0a0b14] px-3.5 py-1.5 rounded-full font-bold text-xs uppercase tracking-wider border border-black/20 hover:scale-105 transition-transform"
                >
                  {item.name}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
