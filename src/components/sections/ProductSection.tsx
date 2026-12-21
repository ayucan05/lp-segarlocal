import { Info } from "lucide-react";
import { products } from "@/data/products";
import { publicAssetExists } from "@/lib/assets";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ProductWithAsset } from "@/components/ui/ProductCard";
import { ProductCatalog } from "./ProductCatalog";

export function ProductSection() {
  // Cek di server apakah foto produk tersedia agar kartu dapat memakai fallback.
  const items: ProductWithAsset[] = products.map((p) => ({
    ...p,
    imageAvailable: publicAssetExists(p.image),
  }));

  return (
    <section id="produk" aria-labelledby="product-heading" className="py-16 lg:py-24">
      <div className="container">
        <div className="flex flex-col items-center gap-4">
          <SectionHeading
            id="product-heading"
            eyebrow="Katalog"
            title="Pilihan Produk Segar"
            description="Lihat beberapa contoh produk yang dapat menjadi pilihan untuk kebutuhan dapurmu."
          />
          <span className="inline-flex items-center gap-1.5 rounded-full border border-harvest-yellow bg-soft-yellow px-3 py-1 text-xs font-bold text-deep-green">
            <Info className="h-3.5 w-3.5" aria-hidden="true" />
            Data contoh
          </span>
        </div>

        <ProductCatalog products={items} />

        <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-text-muted">
          * Produk, foto, dan harga di atas merupakan data contoh. Harga dapat berubah setelah konfirmasi ketersediaan
          bersama tim melalui WhatsApp.
        </p>
      </div>
    </section>
  );
}
