"use client";

import { PackageOpen } from "lucide-react";
import { useMemo, useState } from "react";
import { productCategories, type ProductFilter } from "@/data/products";
import { ProductCard, type ProductWithAsset } from "@/components/ui/ProductCard";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function ProductCatalog({ products }: { products: ProductWithAsset[] }) {
  const [active, setActive] = useState<ProductFilter>("Semua");

  const counts = useMemo(() => {
    const map = new Map<ProductFilter, number>();
    productCategories.forEach((c) =>
      map.set(c, c === "Semua" ? products.length : products.filter((p) => p.category === c).length),
    );
    return map;
  }, [products]);

  const filtered = useMemo(
    () => (active === "Semua" ? products : products.filter((p) => p.category === active)),
    [active, products],
  );

  return (
    <div className="mt-10">
      <div
        role="group"
        aria-label="Filter kategori produk"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
      >
        {productCategories.map((category) => {
          const isActive = active === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(category)}
              className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors ${
                isActive
                  ? "border-brand-green bg-brand-green text-white shadow-soft"
                  : "border-border bg-white text-text-primary hover:border-brand-green/40 hover:bg-soft-yellow"
              }`}
            >
              {category}
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  isActive ? "bg-white/20 text-white" : "bg-cream text-text-muted"
                }`}
              >
                {counts.get(category)}
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Menampilkan {filtered.length} produk untuk kategori {active}.
      </p>

      {filtered.length > 0 ? (
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mx-auto mt-8 flex max-w-md flex-col items-center gap-4 rounded-3xl border border-dashed border-border bg-white px-6 py-12 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-soft-yellow text-brand-green">
            <PackageOpen className="h-7 w-7" aria-hidden="true" />
          </span>
          <h3 className="text-lg">Belum ada contoh produk di kategori ini</h3>
          <p className="text-sm text-text-muted">
            Tanyakan langsung kebutuhanmu kepada tim untuk mengetahui pilihan yang tersedia.
          </p>
          <WhatsAppButton message={`Halo Segar Lokal.id, saya ingin bertanya tentang produk kategori ${active}.`}>
            Tanya via WhatsApp
          </WhatsAppButton>
        </div>
      )}
    </div>
  );
}
