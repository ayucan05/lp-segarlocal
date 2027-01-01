"use client";

import { ArrowRight, ChevronLeft, ChevronRight, PackageOpen, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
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
  /** Jika diisi (misal 8 di beranda), hanya menampilkan sejumlah ini dan memunculkan tombol ke halaman /produk. */
  maxItems?: number;
  /** Tampilkan kotak pencarian (dipakai di halaman /produk). */
  showSearch?: boolean;
  /** Kategori awal yang aktif (misal dari query ?category= di /produk). */
  initialCategory?: string;
};

export function ProductCatalog({
  products,
  categories,
  totalCount,
  phone,
  isLiveData = false,
  maxItems,
  showSearch = false,
  initialCategory = "semua",
}: ProductCatalogProps) {
  const validInitial =
    initialCategory === "semua" || categories.some((c) => c.slug === initialCategory)
      ? initialCategory
      : "semua";

  const [activeSlug, setActiveSlug] = useState<string>(validInitial);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const isPausedRef = useRef(false);
  const pauseTimerRef = useRef<number | null>(null);

  const allTabs = useMemo(
    () => [{ slug: "semua", name: "Semua", count: totalCount }, ...categories],
    [categories, totalCount],
  );

  // Jeda sementara saat user mengklik kategori / tombol panah / geser sentuh
  const pauseTemporarily = (ms = 2500) => {
    isPausedRef.current = true;
    if (pauseTimerRef.current) window.clearTimeout(pauseTimerRef.current);
    pauseTimerRef.current = window.setTimeout(() => {
      isPausedRef.current = false;
      pauseTimerRef.current = null;
    }, ms);
  };

  // Auto-scroll horizontal halus (carousel bergerak ke samping) + tetap bisa di-scroll manual
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 36;

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isPausedRef.current && el.scrollWidth > el.clientWidth) {
        el.scrollLeft += speedPxPerSec * dt;
        const half = el.scrollWidth / 2;
        if (half > 0 && el.scrollLeft >= half) {
          el.scrollLeft -= half;
        }
      }
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(rafId);
      if (pauseTimerRef.current) window.clearTimeout(pauseTimerRef.current);
    };
  }, [allTabs.length]);

  const scrollCategories = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    pauseTemporarily(2500);
    const half = el.scrollWidth / 2;
    const distance = Math.max(200, Math.round(el.clientWidth * 0.55));
    if (direction === "left" && el.scrollLeft <= 10 && half > 0) {
      el.scrollLeft += half;
    }
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  const activeCategoryName = useMemo(() => {
    if (activeSlug === "semua") return "Semua";
    return categories.find((c) => c.slug === activeSlug)?.name ?? "Semua";
  }, [activeSlug, categories]);

  const filtered = useMemo(() => {
    const byCategory =
      activeSlug === "semua" ? products : products.filter((p) => p.categorySlug === activeSlug);
    const trimmed = searchQuery.trim().toLowerCase();
    if (!trimmed) return byCategory;
    return byCategory.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.description.toLowerCase().includes(trimmed) ||
        p.category.toLowerCase().includes(trimmed),
    );
  }, [activeSlug, products, searchQuery]);

  const visibleProducts = maxItems ? filtered.slice(0, maxItems) : filtered;
  const viewAllHref = activeSlug === "semua" ? "/produk" : `/produk?category=${encodeURIComponent(activeSlug)}`;

  const renderCategoryTrack = (duplicate: boolean) => (
    <div
      className={`flex shrink-0 items-center gap-2.5 pr-2.5 ${duplicate ? "motion-reduce:hidden" : ""}`}
      aria-hidden={duplicate || undefined}
    >
      {allTabs.map((tab) => {
        const isActive = activeSlug === tab.slug;
        return (
          <button
            key={`${duplicate ? "dup-" : ""}${tab.slug}`}
            type="button"
            tabIndex={duplicate ? -1 : undefined}
            aria-pressed={isActive}
            onClick={() => {
              setActiveSlug(tab.slug);
              pauseTemporarily(2500);
            }}
            className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors ${
              isActive
                ? "border-brand-green bg-brand-green text-white shadow-soft"
                : "border-border bg-white text-text-primary hover:border-brand-green/40 hover:bg-soft-yellow"
            }`}
          >
            {tab.name}
            <span
              className={`rounded-full px-2 py-0.5 text-xs ${
                isActive ? "bg-white/20 text-white" : "bg-cream text-text-muted"
              }`}
            >
              {tab.count}
            </span>
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="mt-10">
      {showSearch && (
        <div className="mx-auto mb-6 max-w-md">
          <label htmlFor="product-search" className="sr-only">
            Cari produk
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
              aria-hidden="true"
            />
            <input
              id="product-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari sayuran, rempah, atau bumbu..."
              className="min-h-[48px] w-full rounded-full border border-border bg-white pl-11 pr-10 text-sm text-text-primary shadow-soft placeholder:text-text-muted focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Hapus pencarian"
                className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-text-muted hover:bg-soft-yellow hover:text-deep-green"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Carousel kategori produk: bergerak otomatis ke samping & tetap bisa di-scroll manual */}
      <div className="relative flex items-center gap-2">
        <button
          type="button"
          onClick={() => scrollCategories("left")}
          aria-label="Geser kategori ke kiri"
          className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-white text-deep-green shadow-soft transition-colors hover:border-brand-green/40 hover:bg-soft-yellow sm:inline-flex"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <div
          ref={scrollRef}
          role="group"
          aria-label="Filter kategori produk"
          onMouseEnter={() => {
            isPausedRef.current = true;
          }}
          onMouseLeave={() => {
            if (!pauseTimerRef.current) isPausedRef.current = false;
          }}
          onTouchStart={() => {
            isPausedRef.current = true;
          }}
          onTouchEnd={() => pauseTemporarily(2000)}
          onFocus={() => {
            isPausedRef.current = true;
          }}
          onBlur={() => {
            if (!pauseTimerRef.current) isPausedRef.current = false;
          }}
          className="flex flex-1 overflow-x-auto py-1.5 [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {renderCategoryTrack(false)}
          {renderCategoryTrack(true)}
        </div>

        <button
          type="button"
          onClick={() => scrollCategories("right")}
          aria-label="Geser kategori ke kanan"
          className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-white text-deep-green shadow-soft transition-colors hover:border-brand-green/40 hover:bg-soft-yellow sm:inline-flex"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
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

          {maxItems && filtered.length > maxItems && (
            <div className="mt-10 flex justify-center">
              <ButtonLink href={viewAllHref} variant="secondary" size="lg">
                Lihat Semua Produk ({filtered.length})
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          )}
        </>
      ) : (
        <div className="mx-auto mt-8 flex max-w-md flex-col items-center gap-4 rounded-3xl border border-dashed border-border bg-white px-6 py-12 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-soft-yellow text-brand-green">
            <PackageOpen className="h-7 w-7" aria-hidden="true" />
          </span>
          <h3 className="text-lg">
            {searchQuery.trim() ? "Produk tidak ditemukan" : "Belum ada produk di kategori ini"}
          </h3>
          <p className="text-sm text-text-muted">
            Tanyakan langsung kebutuhanmu kepada tim untuk mengetahui pilihan yang tersedia.
          </p>
          <WhatsAppButton
            phone={phone}
            message={`Halo Segar Lokal.id, saya ingin bertanya tentang produk ${
              searchQuery.trim() ? searchQuery.trim() : `kategori ${activeCategoryName}`
            }.`}
          >
            Tanya via WhatsApp
          </WhatsAppButton>
        </div>
      )}
    </div>
  );
}
