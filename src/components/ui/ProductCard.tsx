import { Apple, Carrot, Leaf, MessageCircle, Package } from "lucide-react";
import type { Product, ProductCategory } from "@/data/products";
import { formatPrice } from "@/lib/formatCurrency";
import { getProductMessage, getWhatsAppUrl } from "@/lib/whatsapp";
import { buttonClasses } from "./Button";
import { ImageWithFallback } from "./ImageWithFallback";

export type ProductWithAsset = Product & { imageAvailable: boolean };

const categoryIcon: Record<ProductCategory, typeof Leaf> = {
  "Sayuran Daun": Leaf,
  "Sayuran Buah": Apple,
  "Umbi & Akar": Carrot,
  Lainnya: Package,
};

function ProductImageFallback({ product }: { product: Product }) {
  const Icon = categoryIcon[product.category];
  return (
    <div
      role="img"
      aria-label={`Ilustrasi pengganti untuk ${product.name}`}
      className="flex h-full w-full flex-col items-center justify-center gap-3 bg-soft-yellow bg-weave text-brand-green"
    >
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-soft">
        <Icon className="h-8 w-8" aria-hidden="true" />
      </span>
      <span className="text-sm font-bold text-deep-green">{product.name}</span>
    </div>
  );
}

export function ProductCard({ product }: { product: ProductWithAsset }) {
  const Icon = categoryIcon[product.category];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden bg-cream">
        <ImageWithFallback
          src={product.image}
          alt={`Foto contoh ${product.name} segar`}
          fill
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
          available={product.imageAvailable}
          fallback={<ProductImageFallback product={product} />}
        />
        {product.featured && (
          <span className="absolute left-4 top-4 rounded-full bg-harvest-yellow px-3 py-1 text-xs font-bold text-deep-green shadow-soft">
            Pilihan Favorit
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-leaf-green/10 px-2.5 py-1 text-xs font-semibold text-brand-green">
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          {product.category}
        </span>
        <h3 className="text-xl">{product.name}</h3>
        <p className="text-sm text-text-muted">{product.description}</p>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-3 border-t border-border pt-4">
          <p className="flex flex-col">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
              Harga contoh
            </span>
            <span className="text-lg font-extrabold text-deep-green">
              {formatPrice(product.price, product.unit)}
            </span>
          </p>
          <a
            href={getWhatsAppUrl(getProductMessage(product.name))}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses("primary", "md")}
            aria-label={`Tanya produk ${product.name} via WhatsApp`}
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Tanya Produk
          </a>
        </div>
      </div>
    </article>
  );
}
