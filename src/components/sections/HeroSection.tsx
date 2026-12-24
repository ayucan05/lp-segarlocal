import { ArrowRight, Leaf, Sun } from "lucide-react";
import Image from "next/image";
import { products } from "@/data/products";
import { publicAssetExists } from "@/lib/assets";
import { ButtonLink } from "@/components/ui/Button";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const HERO_IMAGE = "/images/hero-vegetables.jpg"; // FOTO CONTOH — ganti dengan foto asli

/** Fallback hero: kolase foto produk yang tersedia, atau ilustrasi ikon bila belum ada foto. */
function HeroCollage() {
  const available = products.filter((p) => publicAssetExists(p.image)).slice(0, 3);

  if (available.length < 3) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-soft-yellow bg-weave">
        <span className="flex h-32 w-32 items-center justify-center rounded-full bg-white text-brand-green shadow-lift">
          <Leaf className="h-14 w-14" aria-hidden="true" />
        </span>
      </div>
    );
  }

  const [a, b, c] = available;
  return (
    <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-3 bg-soft-yellow p-3">
      <div className="relative row-span-2 overflow-hidden rounded-[1.75rem]">
        <Image src={a.image} alt={`Foto contoh ${a.name}`} fill priority sizes="(min-width: 1024px) 280px, 50vw" className="object-cover" />
      </div>
      <div className="relative overflow-hidden rounded-[1.75rem]">
        <Image src={b.image} alt={`Foto contoh ${b.name}`} fill sizes="(min-width: 1024px) 280px, 50vw" className="object-cover" />
      </div>
      <div className="relative overflow-hidden rounded-[1.75rem]">
        <Image src={c.image} alt={`Foto contoh ${c.name}`} fill sizes="(min-width: 1024px) 280px, 50vw" className="object-cover" />
      </div>
    </div>
  );
}

export function HeroSection({ phone }: { phone?: string | null }) {
  const heroAvailable = publicAssetExists(HERO_IMAGE);

  return (
    <section id="beranda" aria-labelledby="hero-heading" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-weave opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-harvest-yellow/30 blur-3xl" aria-hidden="true" />

      <div className="container relative grid items-center gap-12 pb-16 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-20">
        <div className="flex flex-col items-start gap-6 lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-green/15 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-green shadow-soft">
            <Leaf className="h-4 w-4" aria-hidden="true" />
            Segar dari Sumber Lokal
          </span>

          <h1 id="hero-heading" className="text-[2.5rem] leading-[1.08] sm:text-5xl lg:text-[3.6rem]">
            Pilihan Segar dari Lokal,{" "}
            <span className="relative whitespace-nowrap text-brand-green">
              <span className="relative z-10">untuk Hidup</span>
              <span className="absolute inset-x-0 bottom-1 -z-0 h-3 rounded-full bg-harvest-yellow/70 sm:h-4" aria-hidden="true" />
            </span>{" "}
            yang Lebih Baik.
          </h1>

          <p className="max-w-xl text-lg text-text-muted">
            Segar Lokal.id menghadirkan pilihan sayuran dan hasil pangan lokal untuk menemani kebutuhan dapur
            sehari-hari maupun usaha kuliner.
          </p>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <ButtonLink href="#produk" size="lg">
              Jelajahi Produk
              <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </ButtonLink>
            <WhatsAppButton phone={phone} variant="secondary" size="lg">
              Konsultasi via WhatsApp
            </WhatsAppButton>
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative mx-auto aspect-[5/4] w-full max-w-[560px]">
            <div className="absolute -inset-3 rotate-3 rounded-[3rem_6rem_3rem_6rem] bg-harvest-yellow sm:-inset-4" aria-hidden="true" />
            <div className="relative h-full w-full overflow-hidden rounded-[3rem_6rem_3rem_6rem] border-4 border-white bg-white shadow-lift">
              <ImageWithFallback
                src={HERO_IMAGE}
                alt="Komposisi aneka sayuran segar lokal dalam keranjang anyaman"
                fill
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
                available={heroAvailable}
                fallback={<HeroCollage />}
              />
            </div>

            <div className="absolute -bottom-5 left-2 flex items-center gap-3 rounded-2xl border border-border bg-white px-4 py-3 shadow-lift sm:-left-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-leaf-green/15 text-brand-green">
                <Leaf className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-sm font-bold text-deep-green">Pilihan hasil lokal</span>
            </div>
            <div className="absolute -top-4 right-2 flex items-center gap-3 rounded-2xl border border-border bg-white px-4 py-3 shadow-lift sm:-right-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-harvest-yellow/40 text-deep-green">
                <Sun className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-sm font-bold text-deep-green">Segar setiap hari</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
