const tones = {
  available: "border-navy/25 bg-[#e8eaf2] text-navy",
  proposed: "border-transparent bg-[#fdebcb] text-[#874a00]",
  proposedOnDark: "border-transparent bg-white/20 text-white",
  planned: "border-white/45 text-white",
};

export default function StatusTag({ tone, children }: { tone: keyof typeof tones; children: React.ReactNode }) {
  return (
    <span className={`inline-flex shrink-0 rounded-md border px-2 py-0.5 text-xs leading-4.5 font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
}
