import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { AboutSection } from "@/components/sections/AboutSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { PartnershipSection } from "@/components/sections/PartnershipSection";
import type { CatalogCategory } from "@/components/sections/ProductCatalog";
import { ProductSection } from "@/components/sections/ProductSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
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

// ISR: refresh data dari API setiap 60 detik
export const revalidate = 60;

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default async function HomePage() {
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

  const catalogProducts: CatalogProduct[] = isLiveCatalog && liveProducts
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

  // 3. Logo Mitra B2B (fallback ke logo placeholder lokal jika API masih kosong)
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

  return (
    <>
      <Header storeName={storeName} logoUrl={storeLogoUrl} phone={storePhone} />
      <main id="konten">
        <HeroSection phone={storePhone} />
        <BenefitsSection />
        <AboutSection />
        <ProductSection
          products={catalogProducts}
          categories={catalogCategories}
          totalCount={totalProductCount}
          isLiveData={isLiveCatalog}
          phone={storePhone}
        />
        <HowItWorksSection phone={storePhone} />
        <PartnershipSection
          partnerLogos={partnerLogos}
          isLivePartners={isLivePartners}
          phone={storePhone}
        />
        <ContactSection phone={storePhone} />
        <TestimonialsSection />
      </main>
      <Footer
        storeName={storeName}
        logoUrl={storeLogoUrl}
        phone={storePhone}
        email={storeEmail}
        address={storeAddress}
        isLiveBranding={isLiveBranding}
      />
      <FloatingWhatsApp phone={storePhone} />
    </>
  );
}
