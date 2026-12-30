import { useId } from "react";
import { preload } from "react-dom";
import logoWhite from "@/public/brand/zoiko-m-logo-white.png";

const wave = (top: number) => `M-10 ${top}${"q40 -16 80 0t80 0".repeat(5)}V130H-10Z`;

/** The logo as a glass that a drifting wave fills: rising from empty, or holding at half full. */
export default function LogoWave({ rising = false }: { rising?: boolean }) {
  const mask = useId();
  const image = { href: logoWhite.src, y: 14, width: 440, height: 82 };
  // Browsers find images inside an SVG late, and the intro starts straight away.
  preload(logoWhite.src, { as: "image" });

  return (
    <svg viewBox="0 0 440 110" className="w-full overflow-visible">
      <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="440" height="110">
        <g className={rising ? "loader-fill" : undefined}>
          <path d={wave(rising ? 12 : 52)} fill="#fff" className="loader-drift" />
        </g>
      </mask>
      <image {...image} opacity={rising ? 0.16 : 0.35} />
      <image {...image} mask={`url(#${mask})`} />
    </svg>
  );
}
