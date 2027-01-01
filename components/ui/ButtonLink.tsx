import { ArrowRight } from "lucide-react";
import Link from "next/link";

const variants = {
  coral: "bg-coral text-navy [--btn-fill:var(--color-navy)] hover:text-white hover:shadow-lg hover:shadow-coral/25",
  /* The next two are for dark and coral backgrounds. */
  coralOnDark: "bg-coral text-navy [--btn-fill:#fff] hover:shadow-lg hover:shadow-black/25",
  navy: "bg-navy text-white [--btn-fill:#fff] hover:text-navy hover:shadow-lg hover:shadow-navy/25",
  navyOnLight: "bg-navy text-white [--btn-fill:var(--color-coral)] hover:text-navy hover:shadow-lg hover:shadow-navy/25",
  light: "bg-mist text-navy [--btn-fill:var(--color-navy)] hover:text-white hover:shadow-lg hover:shadow-black/25",
  outlineDark: "border border-white/70 text-white [--btn-fill:var(--color-coral)] hover:border-coral hover:text-navy",
  outline: "border border-navy/60 text-navy [--btn-fill:var(--color-navy)] hover:text-white",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  arrow?: boolean;
  className?: string;
};

export default function ButtonLink({ href, children, variant = "coral", arrow = true, className = "" }: Props) {
  return (
    <Link
      href={href}
      className={`btn-wave group inline-flex h-13 items-center justify-center gap-2.5 rounded-full px-7 font-semibold whitespace-nowrap focus-visible:rounded-full ${variants[variant]} ${className}`}
    >
      {children}
      {arrow && (
        <ArrowRight aria-hidden className="size-5 transition-transform duration-300 ease-swift group-hover:translate-x-1.5" />
      )}
    </Link>
  );
}
