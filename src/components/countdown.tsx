'use client';

import { useState, useEffect } from 'react';

interface CountdownProps {
  targetDate: string;
  variant?: 'inline' | 'cards';
}

export function Countdown({ targetDate, variant = 'inline' }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  }>({ days: 247, hours: 14, minutes: 38, seconds: 41 });

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const target = new Date(targetDate).getTime();

    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = target - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  if (variant === 'cards') {
    const units = [
      { label: 'D', name: 'DAYS', value: timeLeft.days },
      { label: 'H', name: 'HOURS', value: timeLeft.hours },
      { label: 'M', name: 'MINUTES', value: timeLeft.minutes },
      { label: 'S', name: 'SECONDS', value: timeLeft.seconds },
    ];

    return (
      <div className="flex items-center justify-center gap-2 sm:gap-4 font-heading">
        {units.map(unit => (
          <div
            key={unit.name}
            className="bg-[#1d1e2d] border border-[#282938] hover:border-[#b0f032]/60 rounded-xl px-3 sm:px-6 py-2.5 sm:py-3.5 text-center min-w-[68px] sm:min-w-[90px] shadow-[0_4px_16px_rgba(0,0,0,0.3)] transition-all"
          >
            <div className="text-3xl sm:text-5xl font-black text-[#b0f032] tracking-tight leading-none">
              {mounted ? String(unit.value).padStart(2, '0') : '00'}
            </div>
            <div className="font-label-caps text-[9px] sm:text-[11px] text-[#918f9c] tracking-widest font-bold uppercase mt-1">
              {unit.name}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Exact inline telemetry countdown matching PACEON design specification (no overflow)
  return (
    <div className="flex items-center gap-1.5 sm:gap-2 font-heading text-base sm:text-lg font-bold tracking-tight text-white select-none">
      <div className="flex items-baseline gap-0.5">
        <span className="text-[#b0f032] font-black font-mono">
          {mounted ? String(timeLeft.days).padStart(2, '0') : '00'}
        </span>
        <span className="text-[10px] font-label-caps text-[#918f9c] font-bold">D</span>
      </div>
      <span className="text-[#464651] font-bold">:</span>
      <div className="flex items-baseline gap-0.5">
        <span className="text-[#b0f032] font-black font-mono">
          {mounted ? String(timeLeft.hours).padStart(2, '0') : '00'}
        </span>
        <span className="text-[10px] font-label-caps text-[#918f9c] font-bold">H</span>
      </div>
      <span className="text-[#464651] font-bold">:</span>
      <div className="flex items-baseline gap-0.5">
        <span className="text-[#b0f032] font-black font-mono">
          {mounted ? String(timeLeft.minutes).padStart(2, '0') : '00'}
        </span>
        <span className="text-[10px] font-label-caps text-[#918f9c] font-bold">M</span>
      </div>
      <span className="text-[#464651] font-bold">:</span>
      <div className="flex items-baseline gap-0.5">
        <span className="text-[#b0f032] font-black font-mono">
          {mounted ? String(timeLeft.seconds).padStart(2, '0') : '00'}
        </span>
        <span className="text-[10px] font-label-caps text-[#918f9c] font-bold">S</span>
      </div>
    </div>
  );
}
