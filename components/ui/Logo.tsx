export default function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  const onLight = tone === "light";
  return (
    <span className="group/logo inline-flex font-heading text-[2.1rem] leading-none font-medium tracking-tight">
      <span className={onLight ? "text-navy" : "text-white"}>Zoiko&nbsp;</span>
      <span
        className={`inline-block transition-transform duration-500 ease-swift group-hover/logo:-translate-y-1 ${
          onLight ? "text-teal-bright" : "text-mint"
        }`}
      >
        M
      </span>
      <sup className={`mt-1 text-xs leading-none font-semibold ${onLight ? "text-navy" : "text-white"}`}>™</sup>
    </span>
  );
}
