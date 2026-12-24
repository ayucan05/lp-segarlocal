import { CheckCircle2, MessageCircle, ShoppingBasket } from "lucide-react";
import { howItWorks } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const stepIcons = [ShoppingBasket, MessageCircle, CheckCircle2];

export function HowItWorksSection({ phone }: { phone?: string | null }) {
  return (
    <section id="cara-kerja" aria-labelledby="how-heading" className="bg-white py-16 lg:py-24">
      <div className="container">
        <SectionHeading
          id="how-heading"
          eyebrow="Cara Kerja"
          title="Tiga langkah sederhana"
          description="Mulai dari melihat katalog hingga berbincang langsung dengan tim kami."
        />

        <div className="relative mt-14">
          <div
            className="pointer-events-none absolute left-[16.66%] right-[16.66%] top-8 hidden border-t-2 border-dashed border-harvest-yellow md:block"
            aria-hidden="true"
          />
        <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
          {howItWorks.map((step, i) => {
            const Icon = stepIcons[i] ?? CheckCircle2;
            return (
              <li key={step.title} className="relative flex flex-col items-center gap-4 text-center">
                <span className="relative flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-brand-green text-white shadow-lift">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                  <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-harvest-yellow text-xs font-extrabold text-deep-green ring-2 ring-white">
                    {i + 1}
                  </span>
                </span>
                <h3 className="text-xl">
                  <span className="sr-only">Langkah {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="max-w-xs text-text-muted">{step.description}</p>
              </li>
            );
          })}
        </ol>
        </div>

        <div className="mt-12 flex justify-center">
          <WhatsAppButton phone={phone} size="lg">Mulai Bertanya</WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
