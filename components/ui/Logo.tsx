import Image from "next/image";
import logo from "@/public/brand/zoiko-m-logo.png";
import logoWhite from "@/public/brand/zoiko-m-logo-white.png";

/** Decorative image: every place that uses it already names the link or menu. `dark` is for navy backgrounds. */
export default function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <Image
      src={tone === "light" ? logo : logoWhite}
      alt=""
      sizes="200px"
      loading="eager"
      className="h-7 w-auto transition-transform duration-500 ease-swift hover:scale-105 sm:h-8 xl:max-[1440px]:h-7"
    />
  );
}
