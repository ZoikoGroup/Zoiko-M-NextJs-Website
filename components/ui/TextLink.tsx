import Link from "next/link";

type Props = { href: string; children: React.ReactNode; className?: string };

/** Underlined text link; the underline redraws on hover. Colour comes from the parent or className. */
export default function TextLink({ href, children, className = "text-coral-deep" }: Props) {
  return (
    <Link href={href} prefetch={false} className={`inline-block py-1.5 font-semibold ${className}`}>
      <span className="link-redraw">{children}</span>
    </Link>
  );
}
