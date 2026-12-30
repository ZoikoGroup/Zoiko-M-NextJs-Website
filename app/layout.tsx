import type { Metadata, Viewport } from "next";
import { Figtree, Inter } from "next/font/google";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { LocaleProvider } from "@/components/layout/LocaleProvider";
import RouteTransition from "@/components/layout/RouteTransition";
import SiteLoader from "@/components/layout/SiteLoader";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Zoiko M: Your lifestyle membership", template: "%s | Zoiko M" },
  description: "Explore benefits, compare plans and discover your membership value.",
};

export const viewport: Viewport = { themeColor: "#171d35" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${figtree.variable}`}>
      <body>
        {/* Scroll entrances need JavaScript, so show that content without it. */}
        <noscript>
          <style>{`.reveal{opacity:1;translate:none}.photo-settle,.line-draw,.coral-bar,.dial-photo{scale:1;opacity:1}.tick,.dial-arc{opacity:1;stroke-dashoffset:0}.chart-bar,.map-dots{clip-path:none}.map-pin{opacity:1;scale:1}.map-route{stroke-dashoffset:0}`}</style>
        </noscript>
        <a
          href="#main"
          className="fixed top-3 left-3 z-[60] -translate-y-20 rounded-full bg-coral px-5 py-3 font-semibold text-navy focus:translate-y-0"
        >
          Skip to content
        </a>
        <SiteLoader />
        <RouteTransition />
        <LocaleProvider>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}
