import { Flame } from 'lucide-react';

export default function AdminLoading() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 relative">
      <div className="absolute w-80 h-80 bg-[#b0f032]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center space-y-4">
        {/* Animated Brand Icon */}
        <div className="relative">
          <div className="w-14 h-14 rounded-xl bg-[#b0f032] flex items-center justify-center text-[#233600] font-black shadow-[0_0_24px_rgba(176,240,50,0.4)] animate-pulse">
            <Flame className="w-8 h-8 fill-current stroke-[2.5]" />
          </div>
          {/* Rotating ring */}
          <div className="absolute -inset-2 border-2 border-[#b0f032]/25 border-t-[#b0f032] rounded-2xl animate-spin" />
        </div>

        <div>
          <span className="font-label-caps text-[10px] text-[#b0f032] tracking-widest uppercase font-bold block mb-1">
            RACE CONTROL // PRO SERIES
          </span>
          <h3 className="text-lg font-black text-white font-heading tracking-wider uppercase">
            MEMUAT DATA DASHBOARD...
          </h3>
          <p className="text-xs text-[#918f9c] mt-1 font-body">
            Sinkronisasi data peserta, pembayaran, dan kuota tiket
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-56 h-1 bg-[#1d1e2d] rounded-full overflow-hidden border border-[#282938]">
          <div className="h-full bg-gradient-to-r from-[#b0f032] via-[#d4ff6e] to-[#b0f032] w-full animate-pulse" />
        </div>
      </div>
    </div>
  );
}
