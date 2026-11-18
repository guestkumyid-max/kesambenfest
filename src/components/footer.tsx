import Link from 'next/link';
import { Globe, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

interface FooterProps {
  eventData?: {
    name?: string;
    logo_url?: string;
    whatsapp_number?: string;
    contact_email?: string;
    instagram_url?: string;
    event_location?: string;
  };
}

export function Footer({ eventData }: FooterProps) {
  const whatsapp = (eventData?.whatsapp_number || '6285152043694').replace(/\D/g, '') || '6285152043694';
  const email = eventData?.contact_email || 'tiket@kesambenfest.my.id';
  const location = eventData?.event_location || 'Kecamatan Kesamben, Kabupaten Blitar, Jawa Timur';
  const logo =
    eventData?.logo_url && !eventData.logo_url.includes('images.unsplash.com')
      ? eventData.logo_url
      : '/images/logo-run-on-sunday.png';

  return (
    <footer className="w-full bg-[#0c0d1b] text-[#e2e1f5] border-t border-[#282938] mt-auto">
      {/* Upper Telemetry Sponsor Strip */}
      <div className="w-full bg-[#191a29] py-3.5 border-b border-[#282938]/60">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 flex flex-wrap items-center justify-between gap-4">
          <span className="font-label-caps text-[11px] uppercase text-[#c7c5d3] tracking-widest font-bold">
            Penyelenggara & Kolaborator Acara
          </span>
          <div className="flex items-center gap-6 sm:gap-10 text-xs font-heading font-black tracking-wider text-[#918f9c] uppercase">
            <span className="hover:text-white transition-colors">KARANG TARUNA KESAMBEN</span>
            <span className="hover:text-white transition-colors">KECAMATAN KESAMBEN</span>
            <span className="hover:text-white transition-colors">SMK PEMUDA 3</span>
          </div>
        </div>
      </div>

      {/* Main 5-Column Grid */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3.5 mb-3">
              <Link
                href="/"
                className="h-14 sm:h-16 px-2.5 py-1.5 bg-white rounded-lg shadow-sm flex items-center justify-center shrink-0 hover:scale-105 transition-transform"
                title="Run On Sunday 5K - Kesamben Fest"
              >
                <img
                  src={logo}
                  alt={eventData?.name || 'Run On Sunday 5K - Kesamben Fest'}
                  width={200}
                  height={64}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-auto object-contain"
                />
              </Link>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-heading text-2xl sm:text-3xl font-black uppercase text-white tracking-wider">
                    KESAMBENFEST
                  </span>
                </div>
                <span className="inline-block mt-0.5 font-label-caps text-[10px] text-[#b0f032] uppercase bg-[#1d1e2d] border border-[#282938] px-2 py-0.5 rounded-[2px] font-bold">
                  RUN ON SUNDAY 5K
                </span>
              </div>
            </div>
            <p className="font-body-sm text-xs sm:text-sm text-[#c7c5d3] max-w-sm leading-relaxed">
              Ajang lari santai 5K yang diinisiasi oleh Kesamben Fest bersama Karang Taruna warga Kecamatan Kesamben, Kabupaten Blitar. Menyehatkan warga, mempererat silaturahmi, dan memajukan potensi lokal.
            </p>
            <div className="text-xs text-[#918f9c] space-y-1.5">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#b0f032] shrink-0" />
                <span>{location}</span>
              </div>
              <div className="flex items-center gap-1.5 text-[#c7c5d3]">
                <Phone className="w-3.5 h-3.5 text-[#b0f032] shrink-0" />
                <span>CP Konfirmasi: <strong className="text-white font-mono">+62 851-5204-3694</strong></span>
              </div>
            </div>
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-[2px] bg-[#1d1e2d] border border-[#282938] flex items-center justify-center text-[#c7c5d3] hover:text-[#b0f032] hover:border-[#b0f032]/50 transition-colors"
                aria-label="WhatsApp Panitia"
                title="Hubungi WhatsApp Panitia"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${email}`}
                className="w-9 h-9 rounded-[2px] bg-[#1d1e2d] border border-[#282938] flex items-center justify-center text-[#c7c5d3] hover:text-[#b0f032] hover:border-[#b0f032]/50 transition-colors"
                aria-label="Email Resmi"
                title="Email Resmi Panitia"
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
            </div>
          </div>

          {/* Col 2: Event Highlights */}
          <div>
            <h4 className="font-heading text-base font-bold uppercase text-white mb-4 tracking-wider">
              Agenda Acara
            </h4>
            <ul className="space-y-2 text-xs font-body-sm text-[#c7c5d3]">
              <li>
                <Link href="/#races" className="hover:text-[#b0f032] transition-colors">
                  Run On Sunday 5K
                </Link>
              </li>
              <li>
                <Link href="/#route" className="hover:text-[#b0f032] transition-colors">
                  Rute Sehat Kesamben
                </Link>
              </li>
              <li>
                <Link href="/#loot" className="hover:text-[#b0f032] transition-colors">
                  Medali Finisher 3D
                </Link>
              </li>
              <li>
                <Link href="/#partners" className="hover:text-[#b0f032] transition-colors">
                  Pesta Rakyat & Doorprize
                </Link>
              </li>
              <li>
                <Link href="/#partners" className="hover:text-[#b0f032] transition-colors">
                  Bazaar UMKM Kesamben
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Layanan Peserta */}
          <div>
            <h4 className="font-heading text-base font-bold uppercase text-white mb-4 tracking-wider">
              Layanan Peserta
            </h4>
            <ul className="space-y-2 text-xs font-body-sm text-[#c7c5d3]">
              <li>
                <Link href="/#route" className="hover:text-[#b0f032] transition-colors">
                  Peta Rute & Titik Pos
                </Link>
              </li>
              <li>
                <Link href="/registration/status" className="hover:text-[#b0f032] transition-colors">
                  Cek Status Pendaftaran & Tiket
                </Link>
              </li>
              <li>
                <Link href="/#loot" className="hover:text-[#b0f032] transition-colors">
                  Pengambilan Nomor BIB
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-[#b0f032] transition-colors">
                  FAQ & Pertanyaan Umum
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Informasi & Update */}
          <div>
            <h4 className="font-heading text-base font-bold uppercase text-white mb-4 tracking-wider">
              Info & Pendaftaran
            </h4>
            <p className="font-body-sm text-xs text-[#c7c5d3] mb-3 leading-relaxed">
              Daftar sekarang sebelum kuota tiket 5K habis dan pantau informasi terbaru seputar Kesamben Fest.
            </p>
            <div className="flex flex-col gap-2">
              <Link
                href="/#races"
                className="w-full text-center bg-[#b0f032] text-[#233600] font-heading font-black text-sm uppercase tracking-wider py-2.5 rounded-[2px] transition-transform hover:-translate-y-0.5 shadow-[0_2px_10px_rgba(176,240,50,0.25)] hover:bg-[#b6f638]"
              >
                Daftar Tiket 5K
              </Link>
              <Link
                href="/registration/status"
                className="w-full text-center bg-[#1d1e2d] text-white border border-[#282938] hover:border-[#b0f032] font-heading font-bold text-xs uppercase tracking-wider py-2 rounded-[2px] transition-colors"
              >
                Cek Status Tiket
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Legal bar */}
        <div className="pt-8 border-t border-[#282938] flex flex-col md:flex-row items-center justify-between gap-4 font-body-sm text-xs text-[#918f9c]">
          <div className="text-center md:text-left space-y-1">
            <p>
              &copy; {new Date().getFullYear()} Kesamben Fest — Run On Sunday 5K. Diselenggarakan oleh Karang Taruna Kecamatan Kesamben, Kabupaten Blitar.
            </p>
            <p className="text-[11px] text-[#716f7d]">
              Website dibuat &amp; dikembangkan oleh{' '}
              <a
                href="https://gudangtech.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#b0f032] hover:text-white font-medium underline-offset-2 hover:underline transition-colors inline-flex items-center gap-1"
              >
                <span>Gudangtech</span>
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
            </p>
          </div>
          <div className="flex items-center gap-6 font-label-caps text-[11px] uppercase tracking-wider">
            <Link href="/terms" className="hover:text-white transition-colors">
              Tata Tertib
            </Link>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Kebijakan Privasi
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Ketentuan Lomba
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
