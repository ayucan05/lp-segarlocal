import type { CatalogCategory } from "@/components/sections/ProductCatalog";
import type { PartnerLogoItem } from "@/components/ui/PartnerLogoCarousel";
import type { CatalogProduct } from "@/components/ui/ProductCard";
import { productCategories, products as fallbackProducts } from "@/data/products";
import { partnerBrands as fallbackPartners, siteConfig } from "@/data/site";
import { publicAssetExists } from "@/lib/assets";
import {
  getPartnerLogos,
  getPublicCategories,
  getPublicProducts,
  getStoreBranding,
  resolveAssetUrl,
} from "@/lib/segarlokalApi";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export type StorefrontData = {
  storeName: string;
  storeLogoUrl: string | null;
  storePhone: string;
  storeEmail: string;
  storeAddress: string | null;
  isLiveBranding: boolean;
  catalogProducts: CatalogProduct[];
  catalogCategories: CatalogCategory[];
  totalProductCount: number;
  isLiveCatalog: boolean;
  partnerLogos: PartnerLogoItem[];
  isLivePartners: boolean;
};

/**
 * Mengambil seluruh data publik (branding, kategori, produk, logo mitra) secara paralel
 * dengan fallback otomatis ke data lokal bila API belum tersedia.
 */
export async function getStorefrontData(): Promise<StorefrontData> {
  const [brandingRes, categoriesRes, productsRes, partnersRes] = await Promise.allSettled([
    getStoreBranding(),
    getPublicCategories(),
    getPublicProducts({ limit: 48 }),
    getPartnerLogos(),
  ]);

  // 1. Branding & Kontak
  const liveBranding = brandingRes.status === "fulfilled" ? brandingRes.value : null;
  const storeName = liveBranding?.store_name || siteConfig.name;
  const storeLogoUrl = resolveAssetUrl(liveBranding?.store_logo_url);
  const storePhone = liveBranding?.store_contact_phone || siteConfig.whatsappNumber;
  const storeEmail = liveBranding?.store_contact_email || siteConfig.email;
  const storeAddress = liveBranding?.store_address || null;
  const isLiveBranding = Boolean(liveBranding);

  // 2. Produk & Kategori
  const liveProducts =
    productsRes.status === "fulfilled" && Array.isArray(productsRes.value.data)
      ? productsRes.value.data
      : null;
  const liveCategories =
    categoriesRes.status === "fulfilled" && Array.isArray(categoriesRes.value)
      ? categoriesRes.value
      : null;

  const isLiveCatalog = Boolean(liveProducts && liveProducts.length > 0);

  const catalogProducts: CatalogProduct[] =
    isLiveCatalog && liveProducts
      ? liveProducts.map((p) => {
          const image = resolveAssetUrl(p.image_url);
          return {
            id: String(p.id),
            name: p.name,
            slug: p.slug,
            category: p.category_name || "Lainnya",
            categorySlug: p.category_slug || slugify(p.category_name || "lainnya"),
            description: p.description || "Produk segar pilihan lokal.",
            price: p.price,
            unit: p.unit || "kg",
            image,
            imageAvailable: Boolean(image),
            featured: p.is_featured,
          };
        })
      : fallbackProducts.map((p) => ({
          id: p.id,
          name: p.name,
          slug: p.id,
          category: p.category,
          categorySlug: slugify(p.category),
          description: p.description,
          price: p.price,
          unit: p.unit,
          image: p.image,
          imageAvailable: publicAssetExists(p.image),
          featured: p.featured,
        }));

  const catalogCategories: CatalogCategory[] =
    isLiveCatalog && liveCategories && liveCategories.length > 0
      ? liveCategories
          .slice()
          .sort((a, b) => a.sort_order - b.sort_order)
          .map((c) => ({
            slug: c.slug,
            name: c.name,
            count: c.product_count,
          }))
      : productCategories
          .filter((c) => c !== "Semua")
          .map((c) => ({
            slug: slugify(c),
            name: c,
            count: fallbackProducts.filter((p) => p.category === c).length,
          }));

  const totalProductCount =
    isLiveCatalog && productsRes.status === "fulfilled" && productsRes.value.meta?.total
      ? productsRes.value.meta.total
      : catalogProducts.length;

  // 3. Logo Mitra B2B
  const livePartnerItems: PartnerLogoItem[] =
    partnersRes.status === "fulfilled" && Array.isArray(partnersRes.value)
      ? partnersRes.value
          .map((p) => ({
            name: p.alias_name || p.name,
            logo: resolveAssetUrl(p.logo_url) || "",
          }))
          .filter((p) => Boolean(p.logo))
      : [];

  const isLivePartners = livePartnerItems.length > 0;
  const partnerLogos: PartnerLogoItem[] = isLivePartners
    ? livePartnerItems
    : fallbackPartners.filter((b) => publicAssetExists(b.logo));

  return {
    storeName,
    storeLogoUrl,
    storePhone,
    storeEmail,
    storeAddress,
    isLiveBranding,
    catalogProducts,
    catalogCategories,
    totalProductCount,
    isLiveCatalog,
    partnerLogos,
    isLivePartners,
  };
}
