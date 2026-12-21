import { ArrowRight, Check, Compass, Target } from "lucide-react";
import { siteConfig, visionMission } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";

const points = [
  "Mendekatkan pilihan hasil lokal ke dapur rumah",
  "Menemani kebutuhan bahan untuk usaha kuliner",
  "Komunikasi ramah langsung bersama tim",
];

export function AboutSection() {
  return (
    <section id="tentang" aria-labelledby="about-heading" className="relative bg-soft-yellow/60 py-16 lg:py-24">
      <div className="pointer-events-none absolute inset-0 bg-weave opacity-70" aria-hidden="true" />
      <div className="container relative grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Kiri: pengenalan brand */}
        <div className="flex flex-col items-start gap-6 lg:col-span-6">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-green">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-green" aria-hidden="true" />
            Tentang Kami
          </span>
          <h2 id="about-heading" className="text-3xl sm:text-4xl">
            Mengenal <span className="text-brand-green">{siteConfig.name}</span>
          </h2>
          <p className="text-lg text-text-muted">
            Kami percaya bahan pangan yang baik berawal dari pilihan yang tepat. Segar Lokal.id hadir untuk
            mendekatkan pilihan hasil lokal dengan orang-orang yang membutuhkannya, mulai dari dapur rumah hingga
            kebutuhan usaha kuliner.
          </p>
          <ul className="flex flex-col gap-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-green text-white">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="font-medium">{point}</span>
              </li>
            ))}
          </ul>
          <ButtonLink href="#produk" size="lg" className="mt-2">
            Kenali Produk Kami
            <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
          </ButtonLink>
        </div>

        {/* Kanan: Visi & Misi */}
        <div className="flex flex-col gap-5 lg:col-span-6">
          <article className="relative overflow-hidden rounded-3xl bg-brand-green p-7 text-white shadow-lift sm:p-8">
            <div className="pointer-events-none absolute inset-0 bg-weave-light" aria-hidden="true" />
            <div className="relative flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-harvest-yellow text-deep-green">
                  <Compass className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-harvest-yellow">Arah Kami</p>
                  <h3 className="text-2xl text-white">Visi</h3>
                </div>
              </div>
              <p className="text-base leading-relaxed text-white/90 sm:text-lg">{visionMission.vision}</p>
            </div>
          </article>

          <article className="flex flex-col gap-4 rounded-3xl border border-border bg-surface p-7 shadow-soft sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-leaf-green/15 text-brand-green">
                <Target className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-green">Langkah Kami</p>
                <h3 className="text-2xl">Misi</h3>
              </div>
            </div>
            <ol className="flex flex-col gap-3">
              {visionMission.missions.map((mission, i) => (
                <li key={mission} className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-harvest-yellow text-xs font-extrabold text-deep-green">
                    {i + 1}
                  </span>
                  <span className="text-sm leading-relaxed text-text-muted sm:text-base">{mission}</span>
                </li>
              ))}
            </ol>
          </article>
        </div>
      </div>
    </section>
  );
}
