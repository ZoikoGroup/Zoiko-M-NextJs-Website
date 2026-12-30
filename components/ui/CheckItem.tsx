import { Check } from "lucide-react";

/** List row whose tick draws itself when the surrounding Reveal comes into view. */
export default function CheckItem({
  children,
  index = 0,
  tickClassName = "text-coral-deep",
}: {
  children: React.ReactNode;
  index?: number;
  tickClassName?: string;
}) {
  return (
    <li className="flex gap-3">
      <Check
        aria-hidden
        strokeWidth={2}
        className={`tick mt-0.5 size-5 shrink-0 ${tickClassName}`}
        style={{ "--i": index } as React.CSSProperties}
      />
      <span>{children}</span>
    </li>
  );
}
