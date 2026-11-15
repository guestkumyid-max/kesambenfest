export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 bg-[#0c0d1b]/70 backdrop-blur-sm flex items-center justify-center pointer-events-none">
      <div className="w-8 h-8 rounded-full border-2 border-[#282938] border-t-[#b0f032] animate-spin" />
    </div>
  );
}
