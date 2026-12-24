import { Apple, Carrot, Flame, Leaf, MessageCircle, Package, Sprout } from "lucide-react";
import { formatPrice } from "@/lib/formatCurrency";
import { getProductMessage, getWhatsAppUrl } from "@/lib/whatsapp";
import { buttonClasses } from "./Button";
import { ImageWithFallback } from "./ImageWithFallback";

export type CatalogProduct = {
  id: string;
  name: string;
  slug: string;
  category: string;
  categorySlug: string;
  description: string;
  price: number;
  unit: string;
  image: string | null;
  imageAvailable: boolean;
  featured?: boolean;
};

function getCategoryIcon(category: string) {
  const lower = category.toLowerCase();
  if (lower.includes("cabai")) return Flame;
  if (lower.includes("buah")) return Apple;
  if (lower.includes("umbi") || lower.includes("akar") || lower.includes("rempah")) return Carrot;
  if (lower.includes("batang") || lower.includes("bumbu")) return Sprout;
  if (lower.includes("daun") || lower.includes("sayur")) return Leaf;
  return Package;
}

function ProductImageFallback({ product }: { product: CatalogProduct }) {
  const Icon = getCategoryIcon(product.category);
  return (
    <div
      role="img"
      aria-label={`Ilustrasi pengganti untuk ${product.name}`}
      className="flex h-full w-full flex-col items-center justify-center gap-3 bg-soft-yellow bg-weave text-brand-green"
    >
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-soft">
        <Icon className="h-8 w-8" aria-hidden="true" />
      </span>
      <span className="px-4 text-center text-sm font-bold text-deep-green">{product.name}</span>
    </div>
  );
}

type ProductCardProps = {
  product: CatalogProduct;
  phone?: string | null;
  isLiveData?: boolean;
};

export function ProductCard({ product, phone, isLiveData = false }: ProductCardProps) {
  const Icon = getCategoryIcon(product.category);
  const isRemote = Boolean(product.image && /^https?:\/\//i.test(product.image));

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden bg-cream">
        <ImageWithFallback
          src={product.image || "/images/segarlokal-logo.jpg"}
          alt={`Foto ${product.name} segar`}
          fill
          sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
          unoptimized={isRemote}
          className="object-cover transition duration-500 group-hover:scale-105"
          available={Boolean(product.image) && product.imageAvailable}
          fallback={<ProductImageFallback product={product} />}
        />
        {product.featured && (
          <span className="absolute left-4 top-4 rounded-full bg-harvest-yellow px-3 py-1 text-xs font-bold text-deep-green shadow-soft">
            Pilihan Favorit
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-leaf-green/10 px-2.5 py-1 text-xs font-semibold text-brand-green">
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          {product.category}
        </span>
        <h3 className="text-xl">{product.name}</h3>
        <p className="text-sm text-text-muted">{product.description}</p>

        <div className="mt-auto flex flex-col gap-3 border-t border-border pt-4">
          <p className="flex flex-col">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
              {isLiveData ? "Harga" : "Harga contoh"}
            </span>
            <span className="text-lg font-extrabold text-deep-green">
              {formatPrice(product.price, product.unit)}
            </span>
          </p>
          <a
            href={getWhatsAppUrl(getProductMessage(product.name), phone)}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses("primary", "md", "w-full")}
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
