const tones = {
  dark: "border-white/45 text-white",
  light: "border-navy/30 text-navy/80",
  soft: "border-transparent bg-[#e6ecf1] text-navy/75",
};

export default function PlannedBadge({ tone = "dark" }: { tone?: keyof typeof tones }) {
  return (
    <span className={`inline-flex shrink-0 rounded-full border px-2.5 py-0.5 font-sans text-xs leading-4 font-medium ${tones[tone]}`}>
      Planned
    </span>
  );
}
