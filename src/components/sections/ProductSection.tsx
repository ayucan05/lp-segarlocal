import { Info } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { CatalogProduct } from "@/components/ui/ProductCard";
import { ProductCatalog, type CatalogCategory } from "./ProductCatalog";

type ProductSectionProps = {
  products: CatalogProduct[];
  categories: CatalogCategory[];
  totalCount: number;
  isLiveData: boolean;
  phone?: string | null;
};

export function ProductSection({
  products,
  categories,
  totalCount,
  isLiveData,
  phone,
}: ProductSectionProps) {
  return (
    <section id="produk" aria-labelledby="product-heading" className="py-16 lg:py-24">
      <div className="container">
        <div className="flex flex-col items-center gap-4">
          <SectionHeading
            id="product-heading"
            eyebrow="Katalog"
            title="Pilihan Produk Segar"
            description={
              isLiveData
                ? "Temukan aneka sayuran, rempah, dan hasil pangan lokal segar untuk kebutuhan dapurmu."
                : "Lihat beberapa contoh produk yang dapat menjadi pilihan untuk kebutuhan dapurmu."
            }
          />
          {!isLiveData && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-harvest-yellow bg-soft-yellow px-3 py-1 text-xs font-bold text-deep-green">
              <Info className="h-3.5 w-3.5" aria-hidden="true" />
              Data contoh
            </span>
          )}
        </div>

        <ProductCatalog
          products={products}
          categories={categories}
          totalCount={totalCount}
          phone={phone}
          isLiveData={isLiveData}
          maxItems={8}
        />

        <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-text-muted">
          {isLiveData
            ? "* Harga dapat berubah sewaktu-waktu mengikuti ketersediaan harian. Konfirmasi harga dan stok terbaru bersama tim melalui WhatsApp."
            : "* Produk, foto, dan harga di atas merupakan data contoh. Harga dapat berubah setelah konfirmasi ketersediaan bersama tim melalui WhatsApp."}
        </p>
      </div>
    </section>
  );
}
