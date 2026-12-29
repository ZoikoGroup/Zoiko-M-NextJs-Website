import { ArrowRight } from "lucide-react";
import Link from "next/link";

const variants = {
  teal: "bg-teal text-white [--btn-fill:var(--color-navy)] hover:shadow-lg hover:shadow-teal/25",
  mint: "bg-mint text-navy [--btn-fill:#fff] hover:shadow-lg hover:shadow-navy/25",
  outlineDark: "border border-white/70 text-white [--btn-fill:var(--color-mint)] hover:border-mint hover:text-navy",
  outline: "border border-navy/60 text-navy [--btn-fill:var(--color-navy)] hover:text-white",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  arrow?: boolean;
  className?: string;
};

export default function ButtonLink({ href, children, variant = "teal", arrow = true, className = "" }: Props) {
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
