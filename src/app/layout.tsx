import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { siteConfig } from "@/data/site";
import { getStoreBranding, resolveAssetUrl } from "@/lib/segarlokalApi";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-jakarta",
});

const defaultDescription =
  "Temukan pilihan sayuran dan hasil pangan lokal untuk kebutuhan rumah dan usaha kuliner.";

export async function generateMetadata(): Promise<Metadata> {
  let storeName = siteConfig.name;
  let logoUrl = siteConfig.logo;

  try {
    const branding = await getStoreBranding();
    if (branding?.store_name) storeName = branding.store_name;
    const resolvedLogo = resolveAssetUrl(branding?.store_logo_url);
    if (resolvedLogo) logoUrl = resolvedLogo;
  } catch {
    // Fallback ke logo dan nama lokal bila API belum dapat diakses.
  }

  const title = `${storeName} — Pilihan Segar dari Lokal`;

  return {
    // Ganti dengan domain produksi sebelum publikasi.
    metadataBase: new URL("https://segarlokal.id"),
    title,
    description: defaultDescription,
    applicationName: storeName,
    keywords: ["sayuran segar", "hasil pangan lokal", "sayur lokal", "pemasok sayuran", storeName],
    icons: {
      icon: logoUrl,
      shortcut: logoUrl,
      apple: logoUrl,
    },
    openGraph: {
      type: "website",
      locale: "id_ID",
      siteName: storeName,
      title,
      description: defaultDescription,
      url: "/",
      images: [{ url: logoUrl, alt: `Logo ${storeName}` }],
    },
    twitter: {
      card: "summary",
      title,
      description: defaultDescription,
    },
    themeColor: "#237A24",
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={jakarta.variable}>
      <body>
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand-green focus:px-5 focus:py-3 focus:font-semibold focus:text-white"
        >
          Lewati ke konten utama
        </a>
        {children}
      </body>
    </html>
  );
}
