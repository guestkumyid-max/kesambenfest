'use client';

import { useState, useRef, useEffect } from 'react';
import { Activity, Zap, Award, Sparkles, MapPin } from 'lucide-react';

interface HeroRunnerShowcaseProps {
  bannerUrl?: string;
  eventName?: string;
}

export function HeroRunnerShowcase({ bannerUrl, eventName }: HeroRunnerShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Mouse tilt parallax on desktop
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const runnerImgSrc =
    bannerUrl ||
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDFe9-BLcTtgmd0pwpPUsWDzvAI-EapoR46nzVvkjEnuZZxLH7A0rtRxsmt0ZOp3uQUmWV5Si8yDPGH7k4sbL_3TpOR1ZMobV2xEXKCTxHn6Nuc5l9I8UWa10NWvZq-SUV0DTfq1Kg5j4sd8kGqZ9B68hbxt7y8H438edRlkrTd7n80n5F_9sz7-IHScTCPPPb6uZEbZqocjfFkzcb3ssTRLslLXJNN0f5fsCOxYKZCIG2wlg6rs0pcLQ';

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setMousePos({ x: 0, y: 0 });
      }}
      className="relative w-full max-w-[620px] h-[520px] sm:h-[590px] lg:h-[660px] flex items-end justify-center select-none"
    >
      {/* Dynamic Ambient Speed Radiance */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#b0f032]/20 via-[#38bdf8]/10 to-transparent rounded-full filter blur-3xl transform scale-110 pointer-events-none animate-pulse-neon" />

      {/* =================================================================== */}
      {/* ANIMATED HORIZONTAL SPEED STREAKS (LEFT TO RIGHT) */}
      {/* =================================================================== */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {/* Streak 1: Electric Lime */}
        <div
          className="absolute top-[28%] left-0 w-full h-[3px] animate-speed-streak-1"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, rgba(176,240,50,0.9) 50%, transparent 100%)',
            boxShadow: '0 0 16px rgba(176,240,50,0.8)',
          }}
        />
        {/* Streak 2: Cyan High Speed */}
        <div
          className="absolute top-[48%] left-0 w-full h-[2.5px] animate-speed-streak-2"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, rgba(56,189,248,0.9) 50%, transparent 100%)',
            boxShadow: '0 0 14px rgba(56,189,248,0.7)',
          }}
        />
        {/* Streak 3: Hot Magenta / Coral */}
        <div
          className="absolute top-[68%] left-0 w-full h-[2px] animate-speed-streak-3"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, rgba(255,45,120,0.85) 50%, transparent 100%)',
            boxShadow: '0 0 14px rgba(255,45,120,0.7)',
          }}
        />

        {/* Speed wind line ribbons */}
        <div className="absolute top-[38%] left-0 w-48 h-[1px] bg-white/40 blur-[0.5px] animate-speed-streak-1" />
        <div className="absolute top-[58%] left-0 w-64 h-[1.5px] bg-[#b0f032]/60 blur-[0.5px] animate-speed-streak-2" />
        <div className="absolute top-[75%] left-0 w-40 h-[1px] bg-[#38bdf8]/50 blur-[0.5px] animate-speed-streak-3" />
      </div>

      {/* =================================================================== */}
      {/* CHROMATIC GHOST RUNNER TRAILS (LEFT BEHIND FOR SPEED BLUR) */}
      {/* =================================================================== */}
      {/* Ghost Trail 2: Cyan (farthest behind to the left) */}
      <div
        className="absolute inset-0 flex items-end justify-center pointer-events-none opacity-25 filter blur-[6px] mix-blend-screen transition-transform duration-700 ease-out"
        style={{
          transform: `translateX(calc(-36px + ${mousePos.x * -15}px)) translateY(${mousePos.y * -8}px) scale(0.97)`,
        }}
      >
        <img
          src={runnerImgSrc}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-contain object-bottom filter hue-rotate-180 brightness-150 contrast-150"
        />
      </div>

      {/* Ghost Trail 1: Neon Lime (close trail to the left) */}
      <div
        className="absolute inset-0 flex items-end justify-center pointer-events-none opacity-40 filter blur-[3px] mix-blend-screen transition-transform duration-500 ease-out"
        style={{
          transform: `translateX(calc(-18px + ${mousePos.x * -25}px)) translateY(${mousePos.y * -12}px) scale(0.985)`,
        }}
      >
        <img
          src={runnerImgSrc}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-contain object-bottom filter hue-rotate-60 brightness-125"
        />
      </div>

      {/* =================================================================== */}
      {/* DYNAMIC GROUND SHADOW (SYNCS WITH RUNNER STRIDE BOUNCE) */}
      {/* =================================================================== */}
      <div
        className="absolute -bottom-3 left-1/4 w-[340px] h-[45px] pointer-events-none rounded-full blur-[14px] -rotate-3 animate-runner-shadow"
        style={{
          background: 'radial-gradient(rgba(4, 4, 30, 0.95) 0%, rgba(4, 4, 30, 0.5) 45%, rgba(0, 0, 0, 0) 75%)',
        }}
      />

      {/* =================================================================== */}
      {/* MAIN RUNNER (ENTRANCE FROM LEFT + CONTINUOUS STRIDE BOUNCE) */}
      {/* =================================================================== */}
      <div
        className="relative z-10 w-full h-full flex items-end justify-center pointer-events-none transition-transform duration-300 ease-out"
        style={{
          transform: `translateX(${mousePos.x * 20}px) translateY(${mousePos.y * 15}px) rotate(${mousePos.x * 3}deg)`,
        }}
      >
        <img
          src={runnerImgSrc}
          alt={eventName || '5K Fun Run Kesamben Fest Runner'}
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-contain object-bottom animate-runner-dash drop-shadow-[0_25px_40px_rgba(4,4,94,0.65)]"
        />
      </div>

      {/* Soft Vignette Ground Floor Blend */}
      <div
        className="absolute bottom-0 inset-x-0 h-14 pointer-events-none z-20"
        style={{
          background: 'linear-gradient(to top, rgba(12, 13, 27, 0.95) 0%, rgba(12, 13, 27, 0) 100%)',
        }}
      />
    </div>
  );
}
