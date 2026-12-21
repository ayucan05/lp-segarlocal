import { Carrot, HeartHandshake, MessageCircle, Sprout } from "lucide-react";
import { benefits, type BenefitIcon } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons: Record<BenefitIcon, typeof Sprout> = {
  sprout: Sprout,
  carrot: Carrot,
  "message-circle": MessageCircle,
  "heart-handshake": HeartHandshake,
};

export function BenefitsSection() {
  return (
    <section aria-labelledby="benefits-heading" className="py-16 lg:py-24">
      <div className="container">
        <SectionHeading
          id="benefits-heading"
          eyebrow="Kenapa Segar Lokal.id"
          title="Dekat dengan hasil lokal, mudah untuk dapurmu"
          description="Kami ingin memilih bahan pangan terasa sederhana, hangat, dan menyenangkan."
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((item, i) => {
            const Icon = icons[item.icon];
            return (
              <li
                key={item.title}
                className="group relative flex flex-col gap-4 rounded-3xl border border-border bg-surface p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-leaf-green/40 hover:shadow-lift"
              >
                <span
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-colors ${
                    i % 2 === 0
                      ? "bg-leaf-green/15 text-brand-green group-hover:bg-brand-green group-hover:text-white"
                      : "bg-harvest-yellow/40 text-deep-green group-hover:bg-harvest-yellow"
                  }`}
                >
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="text-lg">{item.title}</h3>
                <p className="text-sm text-text-muted">{item.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
