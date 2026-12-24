import { ArrowUpRight, Handshake, Info, Sprout, Store, Users } from "lucide-react";
import { partnerships, showPartnerShowcase, type PartnershipIcon } from "@/data/site";
import { getPartnershipMessage, getWhatsAppUrl } from "@/lib/whatsapp";
import { PartnerLogoCarousel, type PartnerLogoItem } from "@/components/ui/PartnerLogoCarousel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const icons: Record<PartnershipIcon, typeof Sprout> = {
  sprout: Sprout,
  store: Store,
  users: Users,
};

type PartnershipSectionProps = {
  partnerLogos: PartnerLogoItem[];
  isLivePartners: boolean;
  phone?: string | null;
};

export function PartnershipSection({
  partnerLogos,
  isLivePartners,
  phone,
}: PartnershipSectionProps) {
  return (
    <section id="kemitraan" aria-labelledby="partnership-heading" className="relative py-16 lg:py-24">
      <div className="container">
        <SectionHeading
          id="partnership-heading"
          eyebrow="Kemitraan"
          title="Tumbuh Bersama Segar Lokal.id"
          description="Kami terbuka untuk menjalin kerja sama yang saling mendukung bersama pelaku lokal, usaha kuliner, maupun komunitas."
        />

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {partnerships.map((item, i) => {
            const Icon = icons[item.icon];
            return (
              <li key={item.title}>
                <article className="group flex h-full flex-col gap-5 rounded-3xl border border-border bg-surface p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-leaf-green/40 hover:shadow-lift">
                  <span
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-colors ${
                      i === 1
                        ? "bg-harvest-yellow/40 text-deep-green group-hover:bg-harvest-yellow"
                        : "bg-leaf-green/15 text-brand-green group-hover:bg-brand-green group-hover:text-white"
                    }`}
                  >
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>

                  <div className="flex flex-1 flex-col gap-2">
                    <h3 className="text-xl">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-text-muted">{item.description}</p>
                  </div>

                  <div className="border-t border-border pt-4">
                    <a
                      href={getWhatsAppUrl(getPartnershipMessage(item.title), phone)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-brand-green transition-colors hover:text-deep-green"
                      aria-label={`Diskusikan kemitraan ${item.title} via WhatsApp`}
                    >
                      <span>Diskusikan Kemitraan</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        {showPartnerShowcase && partnerLogos.length > 0 && (
          <div className="mt-14">
            <div className="flex flex-col items-center gap-3 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-green">Pelanggan &amp; Mitra</p>
              <h3 className="text-2xl sm:text-3xl">Brand Kuliner &amp; Mitra Kami</h3>
              {!isLivePartners && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-harvest-yellow bg-soft-yellow px-3 py-1 text-xs font-bold text-deep-green">
                  <Info className="h-3.5 w-3.5" aria-hidden="true" />
                  Logo contoh
                </span>
              )}
            </div>

            <div className="mt-8">
              <PartnerLogoCarousel logos={partnerLogos} />
            </div>

            {!isLivePartners && (
              <p className="mt-4 text-center text-xs text-text-muted">
                * Logo di atas merupakan placeholder dan akan otomatis terganti saat logo mitra diunggah melalui Admin
                Panel.
              </p>
            )}
          </div>
        )}

        <div className="mt-10 flex flex-col items-center gap-4 rounded-3xl border border-harvest-yellow/80 bg-soft-yellow/60 px-6 py-8 text-center sm:flex-row sm:justify-between sm:px-8 sm:text-left">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-start">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-harvest-yellow text-deep-green">
              <Handshake className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-lg">Punya ide kolaborasi lainnya?</h3>
              <p className="mt-1 max-w-xl text-sm text-text-muted">
                Ceritakan kebutuhan atau rencana kerja samamu. Skema dan detail kemitraan dapat dibahas langsung
                bersama tim kami.
              </p>
            </div>
          </div>
          <WhatsAppButton
            phone={phone}
            message={getPartnershipMessage()}
            size="lg"
            className="shrink-0"
          >
            Ajukan Kemitraan
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
