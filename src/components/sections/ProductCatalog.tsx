"use client";

import { ChevronDown, ChevronUp, PackageOpen } from "lucide-react";
import { useMemo, useState } from "react";
import { ProductCard, type CatalogProduct } from "@/components/ui/ProductCard";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export type CatalogCategory = {
  slug: string;
  name: string;
  count: number;
};

type ProductCatalogProps = {
  products: CatalogProduct[];
  categories: CatalogCategory[];
  totalCount: number;
  phone?: string | null;
  isLiveData?: boolean;
};

const INITIAL_VISIBLE = 8;

export function ProductCatalog({
  products,
  categories,
  totalCount,
  phone,
  isLiveData = false,
}: ProductCatalogProps) {
  const [activeSlug, setActiveSlug] = useState<string>("semua");
  const [expanded, setExpanded] = useState(false);

  const activeCategoryName = useMemo(() => {
    if (activeSlug === "semua") return "Semua";
    return categories.find((c) => c.slug === activeSlug)?.name ?? "Semua";
  }, [activeSlug, categories]);

  const filtered = useMemo(
    () => (activeSlug === "semua" ? products : products.filter((p) => p.categorySlug === activeSlug)),
    [activeSlug, products],
  );

  const visibleProducts = expanded ? filtered : filtered.slice(0, INITIAL_VISIBLE);
  const hasMore = filtered.length > INITIAL_VISIBLE;

  const handleSelectCategory = (slug: string) => {
    setActiveSlug(slug);
    setExpanded(false);
  };

  return (
    <div className="mt-10">
      <div
        role="group"
        aria-label="Filter kategori produk"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
      >
        <button
          type="button"
          aria-pressed={activeSlug === "semua"}
          onClick={() => handleSelectCategory("semua")}
          className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors ${
            activeSlug === "semua"
              ? "border-brand-green bg-brand-green text-white shadow-soft"
              : "border-border bg-white text-text-primary hover:border-brand-green/40 hover:bg-soft-yellow"
          }`}
        >
          Semua
          <span
            className={`rounded-full px-2 py-0.5 text-xs ${
              activeSlug === "semua" ? "bg-white/20 text-white" : "bg-cream text-text-muted"
            }`}
          >
            {totalCount}
          </span>
        </button>

        {categories.map((category) => {
          const isActive = activeSlug === category.slug;
          return (
            <button
              key={category.slug}
              type="button"
              aria-pressed={isActive}
              onClick={() => handleSelectCategory(category.slug)}
              className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors ${
                isActive
                  ? "border-brand-green bg-brand-green text-white shadow-soft"
                  : "border-border bg-white text-text-primary hover:border-brand-green/40 hover:bg-soft-yellow"
              }`}
            >
              {category.name}
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  isActive ? "bg-white/20 text-white" : "bg-cream text-text-muted"
                }`}
              >
                {category.count}
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Menampilkan {visibleProducts.length} dari {filtered.length} produk untuk kategori {activeCategoryName}.
      </p>

      {visibleProducts.length > 0 ? (
        <>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {visibleProducts.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} phone={phone} isLiveData={isLiveData} />
              </li>
            ))}
          </ul>

          {hasMore && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-brand-green/30 bg-white px-6 text-sm font-semibold text-brand-green transition-colors hover:border-brand-green hover:bg-soft-yellow"
              >
                {expanded ? (
                  <>
                    Tampilkan Lebih Sedikit
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    Lihat Semua ({filtered.length} Produk)
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="mx-auto mt-8 flex max-w-md flex-col items-center gap-4 rounded-3xl border border-dashed border-border bg-white px-6 py-12 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-soft-yellow text-brand-green">
            <PackageOpen className="h-7 w-7" aria-hidden="true" />
          </span>
          <h3 className="text-lg">Belum ada produk di kategori ini</h3>
          <p className="text-sm text-text-muted">
            Tanyakan langsung kebutuhanmu kepada tim untuk mengetahui pilihan yang tersedia.
          </p>
          <WhatsAppButton
            phone={phone}
            message={`Halo Segar Lokal.id, saya ingin bertanya tentang produk kategori ${activeCategoryName}.`}
          >
            Tanya via WhatsApp
          </WhatsAppButton>
        </div>
      )}
    </div>
  );
}
