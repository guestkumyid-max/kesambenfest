import { Flame } from 'lucide-react';

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] bg-[#0c0d1b]/90 backdrop-blur-md flex flex-col items-center justify-center p-4">
      {/* Background glow */}
      <div className="absolute w-72 h-72 bg-[#b0f032]/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center space-y-4">
        {/* Animated Brand Icon */}
        <div className="relative">
          <div className="w-16 h-16 rounded-2xl bg-[#b0f032] flex items-center justify-center text-[#233600] shadow-[0_0_30px_rgba(176,240,50,0.5)] animate-pulse">
            <Flame className="w-9 h-9 fill-current stroke-[2.5]" />
          </div>
          {/* Rotating ring */}
          <div className="absolute -inset-2 border-2 border-[#b0f032]/30 border-t-[#b0f032] rounded-3xl animate-spin" />
        </div>

        <div>
          <span className="font-label-caps text-[11px] text-[#b0f032] tracking-widest uppercase font-bold block mb-1">
            RUN ON SUNDAY 5K
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-white font-heading tracking-wider uppercase">
            MEMUAT HALAMAN...
          </h2>
          <p className="text-xs text-[#918f9c] mt-1 font-body">
            Mohon tunggu sebentar, sistem sedang memproses data.
          </p>
        </div>

        {/* Progress bar line */}
        <div className="w-48 h-1 bg-[#1d1e2d] rounded-full overflow-hidden border border-[#282938]">
          <div className="h-full bg-gradient-to-r from-[#b0f032] to-[#d4ff6e] w-full animate-[pulse_1.2s_ease-in-out_infinite]" />
        </div>
      </div>
    </div>
  );
}
