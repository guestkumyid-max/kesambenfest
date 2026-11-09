import Link from 'next/link';
import { Flame, Shield, Radio, Share2, Globe, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  eventData?: {
    name: string;
    whatsapp_number: string;
    contact_email: string;
    instagram_url: string;
    event_location: string;
  };
}

export function Footer({ eventData }: FooterProps) {
  const whatsapp = eventData?.whatsapp_number || '6281234567890';
  const email = eventData?.contact_email || 'info@paceon-marathon.com';
  const location = eventData?.event_location || 'Gelora Bung Karno, Senayan, Jakarta';

  return (
    <footer className="w-full bg-[#0c0d1b] text-[#e2e1f5] border-t border-[#282938] mt-auto">
      {/* Upper Telemetry Sponsor Strip */}
      <div className="w-full bg-[#191a29] py-3.5 border-b border-[#282938]/60">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 flex flex-wrap items-center justify-between gap-4">
          <span className="font-label-caps text-[11px] uppercase text-[#c7c5d3] tracking-widest font-bold">
            Official Partners & Telemetry Sponsors
          </span>
          <div className="flex items-center gap-6 sm:gap-10 text-xs font-heading font-black tracking-wider text-[#918f9c] uppercase">
            <span className="hover:text-white transition-colors">GARMIN</span>
            <span className="hover:text-white transition-colors">POCARI SWEAT</span>
            <span className="hover:text-white transition-colors">MAURTEN</span>
            <span className="hover:text-white transition-colors">STRAVA</span>
            <span className="hover:text-white transition-colors">SEIKO</span>
          </div>
        </div>
      </div>

      {/* Main 5-Column Grid */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2 mb-3">
              <span className="font-heading text-3xl font-black uppercase text-white tracking-wider">
                PACEON
              </span>
              <span className="font-label-caps text-[10px] text-[#b0f032] uppercase bg-[#1d1e2d] border border-[#282938] px-2 py-0.5 rounded-[2px] font-bold">
                42.195K CERTIFIED
              </span>
            </div>
            <p className="font-body-sm text-xs sm:text-sm text-[#c7c5d3] max-w-sm leading-relaxed">
              The premier endurance series blending precision telemetry, elite pacing cohorts, and brutal urban terrain. Unleash your raw kinetic potential across Jakarta boulevards.
            </p>
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-[2px] bg-[#1d1e2d] border border-[#282938] flex items-center justify-center text-[#c7c5d3] hover:text-[#b0f032] hover:border-[#b0f032]/50 transition-colors"
                aria-label="WhatsApp"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${email}`}
                className="w-9 h-9 rounded-[2px] bg-[#1d1e2d] border border-[#282938] flex items-center justify-center text-[#c7c5d3] hover:text-[#b0f032] hover:border-[#b0f032]/50 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              {eventData?.instagram_url && (
                <a
                  href={eventData.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-[2px] bg-[#1d1e2d] border border-[#282938] flex items-center justify-center text-[#c7c5d3] hover:text-[#b0f032] hover:border-[#b0f032]/50 transition-colors"
                  aria-label="Instagram"
                >
                  <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
              )}
              <a
                href="/admin/login"
                className="w-9 h-9 rounded-[2px] bg-[#1d1e2d] border border-[#282938] flex items-center justify-center text-[#c7c5d3] hover:text-[#b0f032] hover:border-[#b0f032]/50 transition-colors"
                title="Portal Panitia"
              >
                <Shield className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Race Divisions */}
          <div>
            <h4 className="font-heading text-base font-bold uppercase text-white mb-4 tracking-wider">
              Race Divisions
            </h4>
            <ul className="space-y-2 text-xs font-body-sm text-[#c7c5d3]">
              <li>
                <Link href="/#races" className="hover:text-[#b0f032] transition-colors">
                  Full Marathon (42.2K)
                </Link>
              </li>
              <li>
                <Link href="/#races" className="hover:text-[#b0f032] transition-colors">
                  Urban 21.1K Challenge
                </Link>
              </li>
              <li>
                <Link href="/#races" className="hover:text-[#b0f032] transition-colors">
                  City 10K Sprint
                </Link>
              </li>
              <li>
                <Link href="/#races" className="hover:text-[#b0f032] transition-colors">
                  Neon 5K Fun Run
                </Link>
              </li>
              <li>
                <Link href="/packages" className="hover:text-[#b0f032] transition-colors">
                  Corporate & Family Relay
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Athlete Desk */}
          <div>
            <h4 className="font-heading text-base font-bold uppercase text-white mb-4 tracking-wider">
              Athlete Desk
            </h4>
            <ul className="space-y-2 text-xs font-body-sm text-[#c7c5d3]">
              <li>
                <Link href="/#route" className="hover:text-[#b0f032] transition-colors">
                  Elevation Profiles & Route
                </Link>
              </li>
              <li>
                <Link href="/registration/status" className="hover:text-[#b0f032] transition-colors">
                  Check BIB & Registration
                </Link>
              </li>
              <li>
                <Link href="/#loot" className="hover:text-[#b0f032] transition-colors">
                  Race Pack Collection
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-[#b0f032] transition-colors">
                  FAQ & Medical Clearance
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="hover:text-[#b0f032] text-[#bfc2ff] font-semibold transition-colors flex items-center gap-1">
                  <Shield className="w-3 h-3 text-[#b0f032]" />
                  Login Portal Panitia
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Telemetry Dispatch */}
          <div>
            <h4 className="font-heading text-base font-bold uppercase text-white mb-4 tracking-wider">
              Telemetry Dispatch
            </h4>
            <p className="font-body-sm text-xs text-[#c7c5d3] mb-3 leading-relaxed">
              Dapatkan analisis pacing mingguan, peta rute, dan pengumuman slot BIB resmi.
            </p>
            <div className="flex flex-col gap-2">
              <input
                className="w-full px-3 py-2 bg-[#1d1e2d] text-[#e2e1f5] placeholder:text-[#918f9c] font-body-sm text-xs rounded-[2px] border border-[#282938] focus:outline-none focus:border-[#b0f032]"
                placeholder="ATHLETE@PACEON.RUN"
                type="email"
              />
              <button
                className="w-full bg-[#b0f032] text-[#233600] font-heading font-black text-sm uppercase tracking-wider py-2 rounded-[2px] transition-transform hover:-translate-y-0.5 shadow-[0_2px_10px_rgba(176,240,50,0.25)] hover:bg-[#b6f638]"
                type="button"
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Legal bar */}
        <div className="pt-8 border-t border-[#282938] flex flex-col md:flex-row items-center justify-between gap-4 font-body-sm text-xs text-[#918f9c]">
          <p className="text-center md:text-left">
            &copy; {new Date().getFullYear()} PACEON Athletic Endurance Series & Nusantara Marathon. All rights reserved. World Athletics Certified.
          </p>
          <div className="flex items-center gap-6 font-label-caps text-[11px] uppercase tracking-wider">
            <Link href="/terms" className="hover:text-white transition-colors">
              Rulebook
            </Link>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Registration
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
