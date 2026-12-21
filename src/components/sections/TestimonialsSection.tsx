import { Quote, UserRound } from "lucide-react";
import { showTestimonials, testimonials } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Testimoni DUMMY. Nonaktifkan dengan `showTestimonials = false` di src/data/site.ts
 * atau kosongkan array `testimonials`.
 */
export function TestimonialsSection() {
  if (!showTestimonials || testimonials.length === 0) return null;

  return (
    <section aria-labelledby="testimonials-heading" className="relative bg-soft-yellow/60 py-16 lg:py-24">
      <div className="pointer-events-none absolute inset-0 bg-weave opacity-70" aria-hidden="true" />
      <div className="container relative">
        <SectionHeading
          id="testimonials-heading"
          eyebrow="Testimoni"
          title="Kata mereka tentang kami"
          description="Contoh tampilan testimoni. Konten di bawah ini adalah data dummy, bukan ulasan pelanggan nyata."
        />

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.name}>
              <figure className="flex h-full flex-col gap-6 rounded-3xl border border-border bg-surface p-7 shadow-soft">
                <Quote className="h-8 w-8 text-harvest-yellow" aria-hidden="true" />
                <blockquote className="flex-1 text-lg font-medium leading-relaxed text-text-primary">
                  “{t.quote}”
                </blockquote>
                <figcaption className="flex items-center gap-3 border-t border-border pt-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-leaf-green/15 text-brand-green">
                    <UserRound className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="flex flex-col">
                    <span className="font-bold">{t.name}</span>
                    <span className="text-xs text-text-muted">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
