import { ArrowRight, Check, Compass, Sprout, Target } from "lucide-react";
import { publicAssetExists } from "@/lib/assets";
import { siteConfig, visionMission } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { Logo } from "@/components/ui/Logo";

const FARM_IMAGE = "/images/local-farm.jpg"; // FOTO CONTOH — ganti dengan foto asli

const points = [
  "Mendekatkan pilihan hasil lokal ke dapur rumah",
  "Menemani kebutuhan bahan untuk usaha kuliner",
  "Komunikasi ramah langsung bersama tim",
];

function FarmFallback() {
  return (
    <div
      role="img"
      aria-label="Ilustrasi kebun sayuran lokal"
      className="flex h-full w-full flex-col items-center justify-center gap-6 bg-gradient-to-b from-soft-yellow via-cream to-leaf-green/25 p-8"
    >
      <span className="rounded-full bg-white p-3 shadow-lift">
        <Logo size={150} />
      </span>
      <div className="flex items-end gap-3 text-brand-green" aria-hidden="true">
        <Sprout className="h-10 w-10" />
        <Sprout className="h-14 w-14 text-leaf-green" />
        <Sprout className="h-10 w-10" />
      </div>
    </div>
  );
}

export function AboutSection() {
  const farmAvailable = publicAssetExists(FARM_IMAGE);

  return (
    <section id="tentang" aria-labelledby="about-heading" className="relative bg-soft-yellow/60 py-16 lg:py-24">
      <div className="pointer-events-none absolute inset-0 bg-weave opacity-70" aria-hidden="true" />
      <div className="container relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[440px] overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-lift">
              <ImageWithFallback
                src={FARM_IMAGE}
                alt="Kebun sayuran hijau dengan keranjang hasil panen"
                fill
                sizes="(min-width: 1024px) 440px, 90vw"
                className="object-cover"
                available={farmAvailable}
                fallback={<FarmFallback />}
              />
            </div>
            <div className="absolute -bottom-6 right-4 hidden rounded-2xl bg-brand-green px-5 py-4 text-white shadow-lift sm:block lg:-right-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-harvest-yellow">Semangat kami</p>
              <p className="font-bold">Segar, lokal, dan dekat.</p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-6 lg:col-span-7">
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
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:mt-20">
          <article className="flex flex-col gap-4 rounded-3xl border border-border bg-surface p-7 shadow-soft sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-harvest-yellow/40 text-deep-green">
                <Compass className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-green">Arah Kami</p>
                <h3 className="text-2xl">Visi</h3>
              </div>
            </div>
            <p className="text-base leading-relaxed text-text-muted sm:text-lg">{visionMission.vision}</p>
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
            <ul className="flex flex-col gap-3">
              {visionMission.missions.map((mission) => (
                <li key={mission} className="flex items-start gap-3">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-green/10 text-brand-green">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-sm leading-relaxed text-text-muted sm:text-base">{mission}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
