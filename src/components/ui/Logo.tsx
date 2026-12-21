import { siteConfig } from "@/data/site";
import { publicAssetExists } from "@/lib/assets";
import { ImageWithFallback } from "./ImageWithFallback";

type LogoProps = {
  size?: number;
  priority?: boolean;
  className?: string;
};

/**
 * Logo resmi Segar Lokal.id dari /public/images/segarlokal-logo.jpg.
 * File asli tidak diubah; emblem lingkaran ditampilkan dalam bingkai bulat dengan
 * skala seragam (proporsi tetap) agar padding putih tidak membuat logo terlalu kecil.
 * Jika file belum tersedia, tampil wordmark teks sebagai fallback sementara.
 */
export function Logo({ size = 48, priority = false, className = "" }: LogoProps) {
  const available = publicAssetExists(siteConfig.logo);

  if (!available) {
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
        src={siteConfig.logo}
        alt={`Logo ${siteConfig.name}`}
        fill
        sizes={`${size * 2}px`}
        priority={priority}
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
