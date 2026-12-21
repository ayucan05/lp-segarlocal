import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { siteConfig } from "@/data/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-jakarta",
});

const title = "Segar Lokal.id — Pilihan Segar dari Lokal";
const description =
  "Temukan pilihan sayuran dan hasil pangan lokal untuk kebutuhan rumah dan usaha kuliner.";

export const metadata: Metadata = {
  // Ganti dengan domain produksi sebelum publikasi.
  metadataBase: new URL("https://segarlokal.id"),
  title,
  description,
  applicationName: siteConfig.name,
  keywords: ["sayuran segar", "hasil pangan lokal", "sayur lokal", "pemasok sayuran", "Segar Lokal.id"],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: siteConfig.name,
    title,
    description,
    url: "/",
    images: [{ url: siteConfig.logo, alt: `Logo ${siteConfig.name}` }],
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  themeColor: "#237A24",
};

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
