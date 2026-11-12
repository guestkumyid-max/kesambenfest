'use client';

import React from 'react';
import type { MediaPartner } from '@/lib/types';

interface PartnersShowcaseProps {
  partners?: MediaPartner[];
}

export function PartnersShowcase({ partners = [] }: PartnersShowcaseProps) {
  // Separate dynamic partners from database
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

        {/* Dynamic Database Sponsors */}
        {dbSponsors.length > 0 ? (
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 max-w-5xl mx-auto mb-10 sm:mb-14">
            {dbSponsors.map((item) => {
              const card = (
                <div
                  key={item.id}
                  className="flex items-center justify-center px-5 py-3 rounded-xl"
                >
                  {item.logo_url ? (
                    <img
                      src={item.logo_url}
                      alt={item.name}
                      className="max-h-12 sm:max-h-14 w-auto object-contain"
                    />
                  ) : (
                    <span className="font-heading font-black text-sm sm:text-base uppercase text-[#0a0b14] px-3 py-1">
                      {item.name}
                    </span>
                  )}
                </div>
              );

              return item.website_url ? (
                <a
                  key={item.id}
                  href={item.website_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus:outline-none"
                  title={item.name}
                >
                  {card}
                </a>
              ) : (
                card
              );
            })}
          </div>
        ) : (
          <div className="text-center py-6 text-xs sm:text-sm text-[#0a0b14]/60 font-semibold mb-8">
            Terbuka untuk sponsorship
          </div>
        )}

        {/* Subtle Horizontal Divider */}
        <div className="w-full max-w-3xl mx-auto h-[1.5px] bg-gradient-to-r from-transparent via-[#0a0b14]/20 to-transparent my-10 sm:my-14" />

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

        {/* Dynamic Database Media Partners */}
        {dbMedia.length > 0 ? (
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6 max-w-5xl mx-auto">
            {dbMedia.map((item) => {
              const card = (
                <div
                  key={item.id}
                  className="flex items-center justify-center px-4 py-2.5 rounded-xl"
                >
                  {item.logo_url ? (
                    <img
                      src={item.logo_url}
                      alt={item.name}
                      className="max-h-10 sm:max-h-12 w-auto object-contain"
                    />
                  ) : (
                    <span className="font-heading font-black text-xs sm:text-sm uppercase text-[#0a0b14] px-3 py-1">
                      {item.name}
                    </span>
                  )}
                </div>
              );

              return item.website_url ? (
                <a
                  key={item.id}
                  href={item.website_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus:outline-none"
                  title={item.name}
                >
                  {card}
                </a>
              ) : (
                card
              );
            })}
          </div>
        ) : (
          <div className="text-center py-6 text-xs sm:text-sm text-[#0a0b14]/60 font-semibold">
            Terbuka untuk rekanan media
          </div>
        )}

        {/* Dynamic Community Partners (if any) */}
        {dbCommunity.length > 0 && (
          <div className="mt-12 sm:mt-16 text-center">
            <span className="font-label-caps text-xs uppercase tracking-widest text-[#0a0b14]/70 font-bold block mb-4">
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
