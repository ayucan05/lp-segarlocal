import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { AboutSection } from "@/components/sections/AboutSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { PartnershipSection } from "@/components/sections/PartnershipSection";
import { ProductSection } from "@/components/sections/ProductSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { getStorefrontData } from "@/lib/landingData";

// ISR: refresh data dari API setiap 60 detik
export const revalidate = 60;

export default async function HomePage() {
  const data = await getStorefrontData();

  return (
    <>
      <Header storeName={data.storeName} logoUrl={data.storeLogoUrl} phone={data.storePhone} />
      <main id="konten">
        <HeroSection phone={data.storePhone} />
        <BenefitsSection />
        <AboutSection />
        <ProductSection
          products={data.catalogProducts}
          categories={data.catalogCategories}
          totalCount={data.totalProductCount}
          isLiveData={data.isLiveCatalog}
          phone={data.storePhone}
        />
        <HowItWorksSection phone={data.storePhone} />
        <PartnershipSection
          partnerLogos={data.partnerLogos}
          isLivePartners={data.isLivePartners}
          phone={data.storePhone}
        />
        <ContactSection phone={data.storePhone} />
        <TestimonialsSection />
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
