import { siteConfig } from "@/data/site";
import { publicAssetExists } from "@/lib/assets";
import { ImageWithFallback } from "./ImageWithFallback";

type LogoProps = {
  size?: number;
  priority?: boolean;
  className?: string;
  /** URL logo dari API branding; fallback ke logo lokal bila null/gagal. */
  src?: string | null;
  alt?: string;
};

/**
 * Logo resmi Segar Lokal.id.
 * Mengutamakan logo dari API `/api/store/branding` jika tersedia, dengan fallback
 * ke `/public/images/segarlokal-logo.jpg` lalu wordmark teks.
 */
export function Logo({ size = 48, priority = false, className = "", src, alt }: LogoProps) {
  const isRemote = Boolean(src && /^https?:\/\//i.test(src));
  const localAvailable = publicAssetExists(siteConfig.logo);
  const resolvedSrc = src || (localAvailable ? siteConfig.logo : null);
  const label = alt || `Logo ${siteConfig.name}`;

  if (!resolvedSrc) {
    return (
      <span
        className={`inline-flex items-center rounded-full bg-harvest-yellow px-3 py-1.5 text-sm font-extrabold text-deep-green ${className}`}
      >
        {siteConfig.name}
      </span>
    );
  }

  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden rounded-full bg-white ${className}`}
      style={{ width: size, height: size }}
    >
      <ImageWithFallback
        src={resolvedSrc}
        alt={label}
        fill
        sizes={`${size * 2}px`}
        priority={priority}
        unoptimized={isRemote}
        className="scale-[1.45] object-contain"
        fallback={
          <span className="flex h-full w-full items-center justify-center bg-harvest-yellow text-[10px] font-extrabold text-deep-green">
            {siteConfig.name}
          </span>
        }
      />
    </span>
  );
}
