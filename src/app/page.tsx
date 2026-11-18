import Link from 'next/link';
import {
  Calendar,
  MapPin,
  Clock,
  Award,
  Users,
  CheckCircle2,
  Shield,
  Zap,
  Ticket,
  ChevronRight,
  ExternalLink,
  Flame,
  Activity,
  ArrowRight,
  Search,
  Watch,
  Droplet,
  HeartPulse,
  Sparkles,
} from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Countdown } from '@/components/countdown';
import { HeroRunnerShowcase } from '@/components/hero-runner-showcase';
import { PartnersShowcase } from '@/components/partners-showcase';
import { FaqAccordion } from '@/components/faq-accordion';
import { ScrollReveal } from '@/components/scroll-reveal';
import { dataService } from '@/lib/data-service';
import { formatRupiah, formatDateIndo } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function HomePage() {
  const event = await dataService.getEvent();
  const packages = await dataService.getPackages();
  const mediaPartners = await dataService.getMediaPartners();

  return (
    <div className="flex flex-col min-h-screen bg-[#111220] text-[#e2e1f5] overflow-x-hidden selection:bg-[#b0f032] selection:text-[#233600]">
      <Navbar eventName={event.name} logoUrl={event.logo_url} />

      <main className="w-full pt-20">
        {/* ========================================================================= */}
        {/* HERO SECTION - RUN ON SUNDAY 5K EDITORIAL */}
        {/* ========================================================================= */}
        <section className="relative w-full overflow-hidden bg-[#0c0d1b]">
          {/* Athletic Speed Atmospheric Lighting / Gradients */}
          <div className="absolute -top-32 right-1/4 w-[600px] h-[600px] rounded-full bg-[#b0f032]/10 blur-[160px] pointer-events-none" />
          <div className="absolute top-1/3 -right-20 w-[550px] h-[550px] rounded-full bg-[#04045e]/50 blur-[150px] pointer-events-none" />
          <div className="absolute -bottom-10 left-10 w-[500px] h-[350px] rounded-full bg-[#FF2D78]/10 blur-[140px] pointer-events-none" />

          {/* Giant Background Editorial Backdrop Typography */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-12 flex justify-center pointer-events-none select-none z-0 overflow-hidden"
          >
            <div className="font-display-hero text-[110px] sm:text-[180px] md:text-[240px] lg:text-[300px] font-black uppercase tracking-tighter leading-none whitespace-nowrap text-stroke-outline opacity-35 select-none transform -skew-x-6 animate-backdrop-glide">
              RUN ON SUNDAY
            </div>
          </div>

          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 pt-6 pb-16 relative z-10">
            {/* Main Hero Stage: Left Content + Overlapping Cutout Runner */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-10 items-center min-h-[580px] lg:min-h-[640px] relative">
              {/* Left Editorial Content */}
              <div className="lg:col-span-6 flex flex-col justify-center relative z-20 pt-4 lg:pt-0">
                <div className="inline-flex items-center gap-2 mb-4 bg-[#1d1e2d] border border-[#282938] px-3 py-1 rounded-[2px] w-fit hero-enter-1">
                  <span
                    className={`w-2 h-2 rounded-full animate-pulse ${event.registration_status === 'OPEN'
                      ? 'bg-[#fff]'
                      : event.registration_status === 'SOLD_OUT'
                        ? 'bg-[#FF2D78]'
                        : 'bg-amber-400'
                      }`}
                  />
                  <span
                    className={`font-label-caps text-[11px] uppercase tracking-widest font-bold ${event.registration_status === 'OPEN'
                      ? 'text-[#fff]'
                      : event.registration_status === 'SOLD_OUT'
                        ? 'text-[#FF2D78]'
                        : 'text-amber-400'
                      }`}
                  >
                    {event.registration_status === 'OPEN'
                      ? 'OFFICIAL 5K FUN RUN // REGISTRATION OPEN'
                      : event.registration_status === 'SOLD_OUT'
                        ? 'OFFICIAL 5K FUN RUN // TICKETS SOLD OUT'
                        : 'OFFICIAL 5K FUN RUN // REGISTRATION CLOSED'}
                  </span>
                </div>

                <div className="mb-2 hero-enter-2">
                  <span className="font-heading text-base sm:text-xl text-[#b0f032] uppercase tracking-wider font-extrabold block">
                    KESAMBEN FEST // KARANG TARUNA KEC. KESAMBEN, KAB. BLITAR
                  </span>
                </div>

                <h1 className="font-display-hero text-6xl sm:text-7xl lg:text-[88px] uppercase tracking-tight text-white leading-[0.92] font-black mb-4 hero-enter-3">
                  RUN ON SUNDAY
                  <br />
                  <span className="text-[#b0f032] drop-shadow-[0_4px_30px_rgba(176,240,50,0.35)]">
                    5K FUN RUN.
                  </span>
                </h1>

                <p className="font-body text-base sm:text-lg text-[#c7c5d3] font-normal leading-relaxed max-w-lg mb-8 hero-enter-4">
                  Ajang lari pagi 5K penuh semangat dan kebersamaan persembahan <strong>Kesamben Fest</strong> bersama <strong>Karang Taruna Kecamatan Kesamben, Kabupaten Blitar</strong>. Nikmati rute sejuk dan asri bersama warga dan komunitas lari Blitar Raya.
                </p>

                {/* Clean High-Contrast Action CTAs */}
                <div className="flex flex-wrap items-center gap-4 hero-enter-5">
                  <Link
                    href="#races"
                    className={`inline-flex items-center justify-center gap-2 font-heading text-lg font-black tracking-wider uppercase px-8 py-3.5 rounded-[2px] shadow-[0_8px_28px_rgba(176,240,50,0.35)] hover:-translate-y-0.5 transition-all duration-200 animate-shimmer-btn ${event.registration_status === 'OPEN'
                      ? 'bg-[#b0f032] text-[#233600] hover:bg-[#b6f638]'
                      : 'bg-[#282938] text-slate-300 hover:bg-[#333446]'
                      }`}
                  >
                    {event.registration_status === 'OPEN'
                      ? 'DAFTAR TIKET 5K →'
                      : event.registration_status === 'SOLD_OUT'
                        ? 'TIKET HABIS (SOLD OUT)'
                        : 'PENDAFTARAN DITUTUP'}
                  </Link>
                  <Link
                    href="/rute"
                    className="inline-flex items-center gap-2 text-[#e2e1f5] hover:text-[#b0f032] font-heading text-lg uppercase tracking-wider px-6 py-3.5 border border-[#282938] rounded-[2px] hover:border-[#b0f032] transition-colors duration-200 backdrop-blur-sm bg-[#111220]/50"
                  >
                    LIHAT RUTE 5K
                  </Link>
                </div>
              </div>

              {/* Right: Kinetic Animated Runner Showcase with Left-to-Right Speed Streaks */}
              <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end z-10 mt-2 lg:mt-0">
                <HeroRunnerShowcase bannerUrl={event.banner_url} eventName={event.name} />
              </div>
            </div>

            {/* Bottom Minimal 3 Clean Stats Floating Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#282938]/60 pt-6 relative z-20 mt-6 hero-enter-stats">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-[#1d1e2d]/60 border border-[#282938] backdrop-blur-md">
                <span className="w-10 h-10 rounded-sm bg-[#b0f032]/10 border border-[#b0f032]/30 flex items-center justify-center text-[#b0f032]">
                  <Activity className="w-6 h-6" />
                </span>
                <div>
                  <span className="font-heading text-2xl text-white font-bold block leading-tight">
                    5.0 KM
                  </span>
                  <span className="font-label-caps text-xs text-[#918f9c] uppercase tracking-wider">
                    Fun Run & Community Walk
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-[#1d1e2d]/60 border border-[#282938] backdrop-blur-md">
                <span className="w-10 h-10 rounded-sm bg-[#b0f032]/10 border border-[#b0f032]/30 flex items-center justify-center text-[#b0f032]">
                  <Users className="w-6 h-6" />
                </span>
                <div>
                  <span className="font-heading text-2xl text-white font-bold block leading-tight">
                    1,000+ RUNNERS
                  </span>
                  <span className="font-label-caps text-xs text-[#918f9c] uppercase tracking-wider">
                    Warga & Komunitas Blitar
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-[#1d1e2d]/60 border border-[#282938] backdrop-blur-md">
                <span className="w-10 h-10 rounded-sm bg-[#b0f032]/10 border border-[#b0f032]/30 flex items-center justify-center text-[#b0f032]">
                  <Award className="w-6 h-6" />
                </span>
                <div>
                  <span className="font-heading text-2xl text-white font-bold block leading-tight">
                    MEDALI & DOORPRIZE
                  </span>
                  <span className="font-label-caps text-xs text-[#918f9c] uppercase tracking-wider">
                    Finisher Medal & Hadiah Menarik
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* LIVE COUNTDOWN TICKER STRIP */}
        {/* ========================================================================= */}
        <section className="w-full bg-[#ff2d78] text-[#fff] py-2 relative overflow-hidden select-none">
          <ScrollReveal variant="fade-up">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-1">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-1">
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 font-heading text-lg sm:text-xl uppercase tracking-wider font-extrabold text-[#fff]">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#fff] animate-pulse" />
                    <span>OFFICIAL RACE DAY</span>
                  </div>
                  <span className="text-[#b0f032] font-black text-xs sm:text-sm bg-[#0c0d1b]/15 px-3 py-0.5 rounded-full">
                    {formatDateIndo(event.event_date)} {event.event_time ? `• ${event.event_time}` : ''}
                  </span>
                  <span className="hidden lg:inline text-[#fff]/40">|</span>
                  <span className="hidden lg:flex items-center gap-3 text-xs font-label-caps tracking-widest text-[#fff] font-bold">
                    <span>5K FUN RUN</span>•<span>KESAMBEN BLITAR</span>•<span>KARANG TARUNA</span>
                  </span>
                </div>

                <div className="flex items-center justify-center gap-2">
                  <div className="flex items-center gap-2.5 sm:gap-3 bg-[#0c0d1b] text-[#fff] px-4 sm:px-5 py-2 rounded-full shadow-xl border border-[#282938]">
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF2D78] animate-ping" />
                      <span className="font-label-caps text-[10px] text-white uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-[#FF2D78] shadow-[0_0_8px_rgba(255,45,120,0.4)]">
                        {event.registration_status === 'OPEN' ? 'KUOTA TERBATAS' : event.registration_status === 'SOLD_OUT' ? 'SOLD OUT' : 'CLOSED'}
                      </span>
                    </div>
                    <div className="h-4 w-[1px] bg-[#464651]/50 shrink-0" />
                    <span className="font-label-caps text-[11px] text-[#fff] tracking-widest uppercase font-bold hidden sm:inline shrink-0">
                      FLAG OFF {event.event_time ? `(${event.event_time})` : ''}:
                    </span>
                    <Countdown targetDate={event.event_date} variant="inline" />
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* ========================================================================= */}
        {/* EDITORIAL MANIFESTO / TENTANG EVENT */}
        {/* ========================================================================= */}
        <section className="w-full bg-[#111220] py-20 relative">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
            <ScrollReveal variant="fade-up">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div className="max-w-2xl">
                  <span className="font-label-caps text-xs uppercase text-[#b0f032] tracking-widest font-bold block mb-1">
                    TENTANG KESAMBEN FEST // RUN ON SUNDAY 5K
                  </span>
                  <h2 className="font-headline-xl text-4xl sm:text-6xl uppercase text-white tracking-tight leading-none font-black">
                    LARI PAGI BERSAMA, <br />
                    <span className="text-[#bfc2ff]">SEHATKAN KESAMBEN.</span>
                  </h2>
                </div>
                <div className="max-w-md">
                  <p className="font-body text-sm sm:text-base text-[#c7c5d3] leading-relaxed">
                    {event.description ||
                      'Diinisiasi oleh pemuda Karang Taruna Kecamatan Kesamben, Kabupaten Blitar. Run On Sunday 5K bukan sekadar adu kecepatan, melainkan ruang temu kebersamaan untuk mengolahragakan masyarakat, mempererat silaturahmi, dan mempromosikan potensi lokal Blitar.'}
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Athletic Photo Strip */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <ScrollReveal variant="fade-up" delay={0}>
                <div className="relative group rounded-lg overflow-hidden bg-[#1d1e2d] h-80">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    alt="Solo runner pacing during dawn"
                    src="https://iili.io/nmOLvzN.md.jpg"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d1b]/95 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="font-label-caps text-xs text-[#b0f032] uppercase tracking-widest">
                      CHAPTER 01
                    </span>
                    <p className="font-heading text-2xl text-white uppercase font-black">
                      UDARA SEGAR MINGGU PAGI
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal variant="fade-up" delay={120}>
                <div className="relative group rounded-lg overflow-hidden bg-[#1d1e2d] h-80">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    alt="Packed crowd of runners starting"
                    src="https://iili.io/nmOLebp.md.jpg"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d1b]/95 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="font-label-caps text-xs text-[#b0f032] uppercase tracking-widest">
                      CHAPTER 02
                    </span>
                    <p className="font-heading text-2xl text-white uppercase font-black">
                      KEBERSAMAAN WARGA & KOMUNITAS
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal variant="fade-up" delay={240}>
                <div className="relative group rounded-lg overflow-hidden bg-[#1d1e2d] h-80">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    alt="Triumphant runners cheering with finisher medals"
                    src="https://iili.io/nmOL8XI.jpg"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d1b]/95 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="font-label-caps text-xs text-[#b0f032] uppercase tracking-widest">
                      CHAPTER 03
                    </span>
                    <p className="font-heading text-2xl text-white uppercase font-black">
                      FINISHER & PESTA RAKYAT
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Mini Sparkline Telemetry Bar */}
            <ScrollReveal variant="fade-up" delay={150}>
              <div className="w-full bg-[#191a29] p-5 sm:p-6 rounded-xl border border-[#282938] flex flex-wrap items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <span className="w-10 h-10 rounded-sm bg-[#b0f032]/10 border border-[#b0f032]/30 flex items-center justify-center text-[#b0f032]">
                    <Activity className="w-6 h-6" />
                  </span>
                  <div>
                    <span className="font-heading text-xl uppercase text-white block leading-tight font-bold">
                      RUTE 5K ASRI & SIAGA MARSHAL
                    </span>
                    <span className="font-body text-xs sm:text-sm text-[#c7c5d3]">
                      Pos hidrasi, tim medis, dan relawan Karang Taruna siaga di titik strategis sepanjang rute 5K Kesamben.
                    </span>
                  </div>
                </div>

                {/* Inline SVG Sparkline */}
                <div className="w-48 sm:w-64 h-10 flex items-center">
                  <svg className="w-full h-full text-[#b0f032] stroke-current fill-none stroke-[2]" viewBox="0 0 240 40">
                    <path d="M0,35 Q30,30 60,25 T120,15 T180,10 T240,2" />
                    <circle cx="60" cy="25" fill="currentColor" r="3" />
                    <circle cx="120" cy="15" fill="currentColor" r="3" />
                    <circle cx="180" cy="10" fill="currentColor" r="3" />
                    <circle cx="240" cy="2" fill="#ffffff" r="4" />
                  </svg>
                </div>

                <Link
                  href="/rute"
                  className="font-label-caps text-xs text-[#b0f032] uppercase font-bold tracking-widest hover:underline flex items-center gap-1"
                >
                  LIHAT DETAIL RUTE 5K →
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* FEATURED RACE TIERS (UPCOMING RACES) */}
        {/* ========================================================================= */}
        <section className="w-full bg-[#0c0d1b] py-20" id="races">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
            <ScrollReveal variant="fade-up">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 border-b border-[#282938] pb-6">
                <div>
                  <h2 className="font-display-hero text-4xl sm:text-6xl uppercase tracking-tight text-white font-black">
                    KATEGORI <span className="text-[#b0f032]">LARI 5K</span>
                  </h2>
                  <p className="font-body text-sm sm:text-base text-[#c7c5d3] mt-2">
                    Lintasan 5 Kilometer ramah pelari melintasi jalanan asri Kecamatan Kesamben, Kabupaten Blitar. {formatDateIndo(event.event_date)} {event.event_time ? `• ${event.event_time}` : ''}.
                  </p>
                </div>
                <div className="flex items-center gap-2 font-label-caps text-xs uppercase tracking-wider text-[#c7c5d3]">
                  <span
                    className={`w-2 h-2 rounded-full animate-pulse ${event.registration_status === 'OPEN'
                      ? 'bg-[#b0f032]'
                      : event.registration_status === 'SOLD_OUT'
                        ? 'bg-[#FF2D78]'
                        : 'bg-amber-400'
                      }`}
                  />
                  <span>
                    {event.registration_status === 'OPEN'
                      ? 'PENDAFTARAN DIBUKA'
                      : event.registration_status === 'SOLD_OUT'
                        ? 'TIKET HABIS (SOLD OUT)'
                        : 'PENDAFTARAN DITUTUP'}{' '}
                    • KESAMBEN FEST 2026
                  </span>
                </div>
              </div>
            </ScrollReveal>

            {/* Dynamic Packages Grid from Supabase Database */}
            {packages.length === 0 ? (
              <div className="p-12 text-center border-2 border-dashed border-[#282938] rounded-xl bg-[#1d1e2d]/50 max-w-xl mx-auto space-y-4">
                <div className="w-12 h-12 rounded-[2px] bg-[#282938] text-[#b0f032] flex items-center justify-center mx-auto">
                  <Ticket className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-xl text-white uppercase font-bold">
                  Belum Ada Kategori Tiket
                </h3>
                <p className="text-xs text-[#c7c5d3]">
                  Kategori tiket lari dapat ditambahkan melalui panel admin di menu Manajemen Paket atau melalui Supabase.
                </p>
                <div className="pt-2">
                  <Link
                    href="/admin/packages"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#b0f032] hover:bg-[#b6f638] text-[#233600] font-heading font-black text-xs uppercase tracking-wider rounded-[2px]"
                  >
                    Buka Manajemen Paket
                  </Link>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {packages.map((pkg, idx) => {
                  const isPopular = pkg.participant_count === 2 || idx === 1;
                  return (
                    <ScrollReveal key={pkg.id} variant="fade-up" delay={idx * 120} className="h-full">
                      <div
                        className={`h-full bg-[#1d1e2d] rounded-xl overflow-hidden flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1.5 shadow-lg border card-hover-glow ${isPopular ? 'border-[#FF2D78]/60 shadow-[0_0_24px_rgba(255,45,120,0.2)] hover:border-[#FF2D78]' : 'border-[#282938] hover:border-[#b0f032]/60 hover:shadow-[0_8px_24px_rgba(176,240,50,0.15)]'
                          }`}
                      >
                        <div>
                          <div className="relative h-52 overflow-hidden bg-[#282938]">
                            <img
                              alt={pkg.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              src={
                                pkg.thumbnail_url ||
                                'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800'
                              }
                              loading="lazy"
                              decoding="async"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1d1e2d] via-transparent to-transparent" />

                            {isPopular && (
                              <div className="absolute top-3 right-3">
                                <span className="font-label-caps text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#FF2D78] text-white shadow-[0_0_8px_rgba(255,45,120,0.4)]">
                                  PILIHAN POPULER
                                </span>
                              </div>
                            )}

                            <div className="absolute bottom-3 left-3">
                              <span className="font-label-caps text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#0c0d1b]/90 text-[#b0f032] border border-[#282938]">
                                {pkg.participant_count} TICKET
                              </span>
                            </div>
                          </div>

                          <div className="p-5">
                            <h3 className="font-heading text-2xl text-white uppercase font-bold mb-1">
                              {pkg.name}
                            </h3>
                            <p className="font-body text-xs text-[#c7c5d3] mb-4 line-clamp-2">
                              {pkg.description || 'Paket pendaftaran Run On Sunday 5K Kesamben Fest dengan fasilitas lengkap peserta.'}
                            </p>

                            <div className="pt-3 border-t border-[#282938]">
                              <span className="font-label-caps text-[10px] text-[#918f9c] uppercase block mb-0.5">
                                BIAYA PENDAFTARAN
                              </span>
                              <span className="font-heading text-2xl text-white font-extrabold text-[#b0f032]">
                                {formatRupiah(pkg.price)}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="p-5 pt-0">
                          <Link
                            href={`/register/${pkg.id}`}
                            className={`w-full py-2.5 font-heading text-base uppercase text-center rounded-[2px] block font-black transition-all ${isPopular
                                ? 'bg-[#b0f032] text-[#233600] hover:bg-[#b6f638] shadow-[0_4px_16px_rgba(176,240,50,0.25)]'
                                : 'bg-[#282938] text-white hover:bg-[#b0f032] hover:text-[#233600]'
                              }`}
                          >
                            DAFTAR {pkg.name.toUpperCase()}
                          </Link>
                        </div>
                      </div>
                    </ScrollReveal>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* ATHLETE KIT & FINISHER GEAR SHOWCASE */}
        {/* ========================================================================= */}
        <section className="w-full bg-[#111220] py-20" id="loot">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
            <ScrollReveal variant="fade-up">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <span className="font-label-caps text-xs text-[#b0f032] uppercase tracking-widest font-bold block mb-1">
                  FASILITAS PESERTA // KESAMBEN FEST
                </span>
                <h2 className="font-headline-xl text-4xl sm:text-5xl uppercase text-white tracking-tight font-black">
                  NOMOR BIB & FASILITAS PESERTA
                </h2>
                <p className="font-body text-sm sm:text-base text-[#c7c5d3] mt-2">
                  Setiap peserta resmi berhak mendapatkan perlengkapan lari berkualitas dari panitia Karang Taruna Kesamben Fest.
                </p>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Gear 1: Official BIB */}
              <ScrollReveal variant="fade-up" delay={0} className="h-full">
                <div className="h-full bg-[#1d1e2d] rounded-xl overflow-hidden p-6 relative flex flex-col justify-between border border-[#282938] hover:border-[#b0f032]/50 hover:-translate-y-1.5 transition-all duration-300 card-hover-glow group">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-label-caps text-xs text-[#b0f032] uppercase bg-[#282938] px-2.5 py-0.5 rounded font-bold">
                        SEMUA PESERTA
                      </span>
                      <span className="font-heading text-lg text-[#918f9c]">01 / 03</span>
                    </div>
                    <h3 className="font-heading text-2xl uppercase text-white font-bold mb-1">
                      NOMOR BIB RESMI RUN ON SUNDAY 5K
                    </h3>
                    <p className="font-body text-xs sm:text-sm text-[#c7c5d3] mb-4">
                      Nomor dada fisik resmi tercetak nama peserta, peniti pengaman, serta akses resmi ke seluruh fasilitas race dan pos hidrasi.
                    </p>
                  </div>
                  <div className="h-64 rounded-lg overflow-hidden bg-[#0d2a3c] relative flex items-center justify-center border border-[#1b3d54]">
                    <img
                      className="w-full h-full object-contain p-1 group-hover:scale-105 transition-transform duration-500"
                      alt="Nomor BIB Resmi Run On Sunday 5K"
                      src="/images/bib-number-5k.jpg"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
              </ScrollReveal>

              {/* Gear 2: Finisher Medal */}
              <ScrollReveal variant="fade-up" delay={140} className="h-full">
                <div className="h-full bg-[#1d1e2d] rounded-xl overflow-hidden p-6 flex flex-col justify-between border border-[#282938] hover:border-[#38bdf8]/50 hover:-translate-y-1.5 transition-all duration-300 card-hover-glow group">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-label-caps text-xs text-[#b0f032] uppercase bg-[#282938] px-2.5 py-0.5 rounded font-bold">
                        MEDALI FINISHER
                      </span>
                      <span className="font-heading text-lg text-[#918f9c]">02 / 03</span>
                    </div>
                    <h3 className="font-heading text-2xl uppercase text-white font-bold mb-1">
                      MEDALI FINISHER 3D EKSKLUSIF
                    </h3>
                    <p className="font-body text-xs text-[#c7c5d3] mb-4">
                      Medali logam die-cast 3D eksklusif dengan tali lanyard custom edisi Kesamben Fest sebagai bukti kebanggaan menuntaskan 5K.
                    </p>
                  </div>
                  <div className="h-64 rounded-lg overflow-hidden bg-[#282938] relative flex items-center justify-center">
                    <img
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      alt="Medali Finisher 3D Eksklusif"
                      src="/images/medali-finisher-5k.jpg"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
              </ScrollReveal>

              {/* Gear 3: Fast Cleaning Shoes & Official Medic */}
              <ScrollReveal variant="fade-up" delay={280} className="h-full">
                <div className="h-full bg-[#1d1e2d] rounded-xl overflow-hidden p-6 flex flex-col justify-between border border-[#282938] hover:border-amber-400/50 hover:-translate-y-1.5 transition-all duration-300 card-hover-glow">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-label-caps text-xs text-[#b0f032] uppercase bg-[#282938] px-2.5 py-0.5 rounded font-bold">
                        SPECIAL SERVICES
                      </span>
                      <span className="font-heading text-lg text-[#918f9c]">03 / 03</span>
                    </div>
                    <h3 className="font-heading text-2xl uppercase text-white font-bold mb-1">
                      FREE FAST CLEANING SHOES & MEDIC
                    </h3>
                    <p className="font-body text-xs text-[#c7c5d3] mb-4">
                      Layanan cuci sepatu cepat gratis di venue finish, Official Medic siaga profesional, refreshment isotonik dingin, dan kupon doorprize.
                    </p>
                  </div>
                  <div className="h-64 rounded-lg overflow-hidden bg-[#151625] border border-[#282938] relative flex flex-col justify-center p-5 space-y-4">
                    <div className="flex items-center gap-2.5 text-xs font-bold text-[#b0f032]">
                      <CheckCircle2 className="w-5 h-5 shrink-0" />
                      <span>Free Fast Cleaning Shoes di Venue</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs font-bold text-white">
                      <CheckCircle2 className="w-5 h-5 text-[#38bdf8] shrink-0" />
                      <span>Official Medic & Tim Medis Siaga</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs font-bold text-white">
                      <CheckCircle2 className="w-5 h-5 text-[#b0f032] shrink-0" />
                      <span>Minuman Isotonik & Air Mineral Segar</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs font-bold text-white">
                      <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" />
                      <span>Kupon Doorprize Hadiah Menarik</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* OFFICIAL PARTNERS & SPONSORS (POSTER FESTIVAL LOCKUP ON PINK BACKGROUND) */}
        {/* ========================================================================= */}
        <ScrollReveal variant="fade-up">
          <PartnersShowcase partners={mediaPartners} />
        </ScrollReveal>

        {/* ========================================================================= */}
        {/* ROUTE MAPS, ELEVATION, & FAQS */}
        {/* ========================================================================= */}
        <section className="w-full bg-[#111220] py-20" id="route">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-5 space-y-6">
                <ScrollReveal variant="fade-right">
                  <div>
                    <span className="font-label-caps text-xs text-[#b0f032] uppercase tracking-widest font-bold block mb-1">
                      PROFIL RUTE 5K
                    </span>
                    <h2 className="font-display-hero text-4xl sm:text-5xl uppercase tracking-tight text-white font-black">
                      RUTE ASRI, AMAN & SEGAR.
                    </h2>
                  </div>

                  <p className="font-body text-sm text-[#c7c5d3] leading-relaxed mt-4">
                    {event.route_info ||
                      'Lintasan 5K dirancang ramah bagi pemula, pemuda, dan keluarga. Melewati jalanan asri dengan pemandangan pedesaan Kecamatan Kesamben, Kabupaten Blitar yang sejuk, aman, dan minim polusi.'}
                  </p>

                  <div className="space-y-3 font-body text-xs mt-6">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-[#1d1e2d] border border-[#282938]">
                      <span className="text-[#c7c5d3]">Start & Finish Arena:</span>
                      <span className="font-bold text-white text-right max-w-[240px]">
                        {event.event_location && event.event_location.toLowerCase().includes('pemuda')
                          ? event.event_location
                          : 'SMK Pemuda 3 Kesamben'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-[#1d1e2d] border border-[#282938]">
                      <span className="text-[#c7c5d3]">Waktu Start (Gun Time):</span>
                      <span className="font-bold text-white">05:30 WIB <span className="text-[#b0f032] text-[11px] font-normal">(Wajib Hadir 05:00 WIB)</span></span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-[#1d1e2d] border border-[#282938]">
                      <span className="text-[#c7c5d3]">Karakter & Format Lomba:</span>
                      <span className="font-bold text-[#b0f032]">Fun Run 5K — Tanpa Cut Off Time (COT)</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-[#1d1e2d] border border-[#282938]">
                      <span className="text-[#c7c5d3]">Pengambilan Nomor BIB:</span>
                      <span className="font-bold text-white text-right">16 - 17 Des 2026 di Samadya Coffee Kesamben</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-[#1d1e2d] border border-[#282938]">
                      <span className="text-[#c7c5d3]">Batasan Usia & Identitas:</span>
                      <span className="font-bold text-white">Tidak Ada Batas Usia (KTP / KK)</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-[#1d1e2d] border border-[#282938]">
                      <span className="text-[#c7c5d3]">Fasilitas Khusus:</span>
                      <span className="font-bold text-[#b0f032]">Official Medic & Free Fast Cleaning Shoes</span>
                    </div>
                  </div>

                  {event.regulations && (
                    <div className="p-4 rounded-xl bg-[#1d1e2d] border border-[#282938] space-y-1.5 mt-4">
                      <span className="font-label-caps text-xs text-[#b0f032] uppercase tracking-wider font-bold block">
                        PERATURAN RESMI LOMBA
                      </span>
                      <p className="text-xs text-[#c7c5d3] whitespace-pre-line leading-relaxed max-h-48 overflow-y-auto pr-1">
                        {event.regulations}
                      </p>
                    </div>
                  )}

                  <div className="pt-4 flex flex-wrap items-center gap-3">
                    <Link
                      href="/rute"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] bg-[#38bdf8] hover:bg-[#38bdf8]/90 text-xs font-bold text-[#041527] uppercase tracking-wider transition-colors shadow-lg shadow-[#38bdf8]/20"
                    >
                      <MapPin className="w-4 h-4" />
                      Lihat Peta Visual Rute Satelit
                    </Link>
                    <a
                      href={event.maps_url || 'https://maps.google.com'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] bg-[#1d1e2d] border border-[#282938] hover:border-[#b0f032] text-xs font-bold text-white uppercase tracking-wider transition-colors"
                    >
                      <ExternalLink className="w-4 h-4 text-[#b0f032]" />
                      Buka di Google Maps
                    </a>
                  </div>
                </ScrollReveal>
              </div>

              {/* FAQ Accordion */}
              <div className="lg:col-span-7" id="faq">
                <ScrollReveal variant="fade-left" delay={150}>
                  <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                    <div>
                      <span className="font-label-caps text-xs text-[#b0f032] uppercase tracking-widest font-bold block mb-1">
                        PERTANYAAN UMUM
                      </span>
                      <h3 className="font-heading text-3xl uppercase text-white font-bold">
                        FAQ & PANDUAN PELARI
                      </h3>
                    </div>
                    {event.whatsapp_number && (
                      <a
                        href={`https://wa.me/${event.whatsapp_number}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-[#b0f032] hover:underline font-bold font-label-caps uppercase flex items-center gap-1"
                      >
                        WhatsApp CP (+62 851-5204-3694) →
                      </a>
                    )}
                  </div>

                  <FaqAccordion items={event.faq} />
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* HIGH IMPACT REGISTRATION HERO CTA & RUNNER LOOKUP PORTAL */}
        {/* ========================================================================= */}
        <section className="w-full bg-[#0c0d1b] relative py-20 overflow-hidden" id="register">
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#b0f032]/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
            <ScrollReveal variant="zoom-in">
              <div className="bg-[#111220] backdrop-blur-xl rounded-2xl p-6 sm:p-10 lg:p-12 shadow-2xl border border-[#282938]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Left Column: Status Tracker Highlights */}
                  <div className="lg:col-span-7">
                    <div className="inline-flex items-center gap-2 mb-4 bg-[#b0f032]/10 border border-[#b0f032]/30 px-3 py-1 rounded-[2px] shadow-[0_0_14px_rgba(176,240,50,0.15)]">
                      <span className="w-2 h-2 rounded-full bg-[#b0f032] animate-pulse" />
                      <span className="font-label-caps text-xs text-[#b0f032] uppercase tracking-widest font-bold">
                        PORTAL PESERTA // CEK STATUS PENDAFTARAN
                      </span>
                    </div>

                    <h2 className="font-display-hero text-4xl sm:text-6xl uppercase tracking-tight text-white leading-none font-black mb-4">
                      CEK STATUS TIKET & <br />
                      <span className="text-[#b0f032]">PENDAFTARAN RUN ON SUNDAY 5K.</span>
                    </h2>

                    <p className="font-body text-sm sm:text-base text-[#c7c5d3] mb-8 max-w-xl leading-relaxed">
                      Sudah mendaftar di Run On Sunday 5K Kesamben Fest? Lacak status verifikasi pembayaran panitia, periksa data pendaftaran, dan akses E-Ticket resmi kamu di sini.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-body text-xs text-[#c7c5d3]">
                      <div className="flex items-center gap-2.5 p-3 rounded-lg bg-[#1d1e2d] border border-[#282938]">
                        <CheckCircle2 className="w-5 h-5 text-[#b0f032] shrink-0" />
                        <span className="font-semibold text-white">Verifikasi Pembayaran Cepat</span>
                      </div>
                      <div className="flex items-center gap-2.5 p-3 rounded-lg bg-[#1d1e2d] border border-[#282938]">
                        <Activity className="w-5 h-5 text-[#b0f032] shrink-0" />
                        <span className="font-semibold text-white">E-Ticket & QR Nomor BIB</span>
                      </div>
                      <div className="flex items-center gap-2.5 p-3 rounded-lg bg-[#1d1e2d] border border-[#282938]">
                        <Shield className="w-5 h-5 text-[#b0f032] shrink-0" />
                        <span className="font-semibold text-white">Informasi Resmi Panitia</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Runner Lookup Form Card */}
                  <div className="lg:col-span-5 bg-[#1d1e2d] p-6 sm:p-8 rounded-xl border border-[#282938] shadow-xl">
                    <div className="mb-6 border-b border-[#282938] pb-4">
                      <span className="font-label-caps text-xs text-[#b0f032] uppercase tracking-widest font-bold block mb-1">
                        CEK STATUS PESERTA
                      </span>
                      <h3 className="font-heading text-2xl uppercase text-white font-bold">
                        PORTAL CEK STATUS
                      </h3>
                      <p className="font-body text-xs text-[#c7c5d3] mt-1">
                        Masukkan ID Registrasi (REG-2026-XXXX) untuk membuka status dan E-Ticket kamu. Nomor registrasi sudah dikirimkan ke email masing-masing.
                      </p>
                    </div>

                    <form action="/registration/status" method="GET" className="space-y-4">
                      <div>
                        <label className="font-label-caps text-[11px] text-[#918f9c] uppercase block mb-1.5 font-bold">
                          REGISTRATION ID / ORDER CODE
                        </label>
                        <div className="relative flex items-center">
                          <Search className="w-4 h-4 text-[#918f9c] absolute left-3 pointer-events-none" />
                          <input
                            name="code"
                            className="w-full bg-[#191a29] text-white placeholder:text-[#918f9c] pl-10 pr-4 py-3 rounded-[2px] font-body text-sm border border-[#333443] focus:outline-none focus:border-[#b0f032]"
                            placeholder="e.g. REG-2026-0005"
                            required
                            type="text"
                          />
                        </div>
                      </div>

                      <button
                        className="w-full mt-4 py-3.5 bg-[#b0f032] text-[#233600] font-heading text-lg font-black tracking-wider uppercase rounded-[2px] transition-all duration-150 hover:-translate-y-0.5 shadow-[0_8px_20px_rgba(176,240,50,0.3)] hover:bg-[#b6f638] flex items-center justify-center gap-2"
                        type="submit"
                      >
                        <span>CEK STATUS PENDAFTARAN →</span>
                      </button>

                      <p className="font-body text-[11px] text-[#c7c5d3] text-center mt-3">
                        Butuh bantuan? Hubungi meja panitia via WhatsApp resmi atau email.
                      </p>
                    </form>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>

      <Footer eventData={event} />
    </div>
  );
}
