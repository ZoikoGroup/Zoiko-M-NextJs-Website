import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Placeholder from "@/components/coming-soon/Placeholder";
import { allLinks } from "@/lib/allLinks";

/**
 * Stand-in for every header and footer link that has no page yet.
 * Adding app/<slug>/page.tsx replaces the stand-in for that link automatically.
 */
type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return allLinks.map(({ href }) => ({ slug: href.slice(1) }));
}

const findPage = async (params: Props["params"]) => {
  const { slug } = await params;
  return allLinks.find(({ href }) => href === `/${slug}`);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await findPage(params))?.label, robots: { index: false } };
}

export default async function PlaceholderPage({ params }: Props) {
  const page = await findPage(params);
  if (!page) notFound();
  return <Placeholder title={page.label} message="We’re still building this page. Please check back soon." />;
}
