import { Leaf, Sprout } from "lucide-react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

/** Section CTA (H): ajakan konsultasi via WhatsApp. */
export function ContactSection({ phone }: { phone?: string | null }) {
  return (
    <section id="konsultasi" aria-labelledby="cta-heading" className="py-16 lg:py-20">
      <div className="container">
        <div className="relative overflow-hidden rounded-[2rem] bg-brand-green px-6 py-14 text-center sm:px-12 lg:px-20 lg:py-16">
          <div className="pointer-events-none absolute inset-0 bg-weave-light" aria-hidden="true" />
          <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-harvest-yellow/25 blur-2xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-leaf-green/40 blur-2xl" aria-hidden="true" />
          <Sprout className="pointer-events-none absolute bottom-6 left-6 hidden h-16 w-16 text-harvest-yellow/40 sm:block" aria-hidden="true" />
          <Leaf className="pointer-events-none absolute right-8 top-8 hidden h-12 w-12 rotate-12 text-harvest-yellow/40 sm:block" aria-hidden="true" />

          <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-5">
            <span className="rounded-full bg-harvest-yellow px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-deep-green">
              Yuk, ngobrol
            </span>
            <h2 id="cta-heading" className="text-3xl text-white sm:text-4xl">
              Ada kebutuhan sayuran untuk rumah atau usahamu?
            </h2>
            <p className="text-lg text-white/85">
              Ceritakan kebutuhanmu. Kami siap membantu memberikan informasi produk dan penawaran.
            </p>
            <WhatsAppButton phone={phone} variant="yellow" size="lg" className="mt-2">
              Mulai Konsultasi
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  );
}
