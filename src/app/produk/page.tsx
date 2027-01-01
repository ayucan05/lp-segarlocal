import { ArrowLeft, Info } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ProductCatalog } from "@/components/sections/ProductCatalog";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";
import { getStorefrontData } from "@/lib/landingData";
import { getStoreBranding } from "@/lib/segarlokalApi";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  let storeName = siteConfig.name;
  try {
    const branding = await getStoreBranding();
    if (branding?.store_name) storeName = branding.store_name;
  } catch {
    // Fallback ke nama lokal
  }

  return {
    title: `Katalog Produk — ${storeName}`,
    description:
      "Jelajahi seluruh pilihan sayuran, rempah, bumbu, dan hasil pangan lokal segar dari Segar Lokal.id.",
  };
}

type ProdukPageProps = {
  searchParams?: { category?: string };
};

export default async function ProdukPage({ searchParams }: ProdukPageProps) {
  const data = await getStorefrontData();
  const initialCategory =
    typeof searchParams?.category === "string" ? searchParams.category : "semua";

  return (
    <>
      <Header storeName={data.storeName} logoUrl={data.storeLogoUrl} phone={data.storePhone} />
      <main id="konten" className="min-h-[70vh] py-10 lg:py-16">
        <div className="container">
          <Link
            href="/#produk"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full text-sm font-semibold text-brand-green transition-colors hover:text-deep-green"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Kembali ke Beranda
          </Link>

          <div className="mt-6 flex flex-col items-center gap-4">
            <SectionHeading
              eyebrow="Katalog Lengkap"
              title="Semua Produk Segar"
              description={
                data.isLiveCatalog
                  ? `Menampilkan ${data.totalProductCount} pilihan sayuran, rempah, dan hasil pangan lokal segar untuk kebutuhan rumah maupun usaha kuliner.`
                  : "Lihat seluruh daftar contoh produk yang dapat menjadi pilihan untuk kebutuhan dapurmu."
              }
            />
            {!data.isLiveCatalog && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-harvest-yellow bg-soft-yellow px-3 py-1 text-xs font-bold text-deep-green">
                <Info className="h-3.5 w-3.5" aria-hidden="true" />
                Data contoh
              </span>
            )}
          </div>

          <ProductCatalog
            products={data.catalogProducts}
            categories={data.catalogCategories}
            totalCount={data.totalProductCount}
            phone={data.storePhone}
            isLiveData={data.isLiveCatalog}
            showSearch
            initialCategory={initialCategory}
          />

          <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-text-muted">
            {data.isLiveCatalog
              ? "* Harga dapat berubah sewaktu-waktu mengikuti ketersediaan harian. Konfirmasi harga dan stok terbaru bersama tim melalui WhatsApp."
              : "* Produk, foto, dan harga di atas merupakan data contoh. Harga dapat berubah setelah konfirmasi ketersediaan bersama tim melalui WhatsApp."}
          </p>
        </div>
      </main>
      <Footer
        storeName={data.storeName}
        logoUrl={data.storeLogoUrl}
        phone={data.storePhone}
        email={data.storeEmail}
        address={data.storeAddress}
        isLiveBranding={data.isLiveBranding}
      />
      <FloatingWhatsApp phone={data.storePhone} />
    </>
  );
}
