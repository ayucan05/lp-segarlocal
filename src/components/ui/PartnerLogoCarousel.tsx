import Image from "next/image";
import { partnerBrands } from "@/data/site";
import { publicAssetExists } from "@/lib/assets";

/**
 * Carousel logo mitra (marquee tak berujung, CSS-only).
 * - Hanya menampilkan logo; nama mitra dipakai sebagai alt text.
 * - Berhenti saat di-hover/fokus.
 * - prefers-reduced-motion: animasi mati, deretan logo dapat digulir manual.
 */
export function PartnerLogoCarousel() {
  const logos = partnerBrands.filter((b) => publicAssetExists(b.logo));
  if (logos.length === 0) return null;

  const renderList = (hidden: boolean) => (
    <ul
      className={`flex shrink-0 items-center gap-5 pr-5 ${hidden ? "motion-reduce:hidden" : ""}`}
      aria-hidden={hidden || undefined}
    >
      {logos.map((brand) => (
        <li
          key={brand.logo}
          className="flex h-24 w-52 shrink-0 items-center justify-center rounded-2xl border border-border bg-white px-6 shadow-soft transition duration-300 hover:border-leaf-green/40 hover:shadow-lift"
        >
          <Image
            src={brand.logo}
            alt={hidden ? "" : `Logo ${brand.name}`}
            width={240}
            height={96}
            unoptimized
            className="h-14 w-auto object-contain opacity-70 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
          />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className="group relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:overflow-x-auto"
      role="region"
      aria-label="Logo pelanggan dan brand kuliner mitra"
    >
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none">
        {renderList(false)}
        {renderList(true)}
      </div>
    </div>
  );
}
