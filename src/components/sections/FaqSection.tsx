"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import { faqs } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section aria-labelledby="faq-heading" className="py-16 lg:py-24">
      <div className="container grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col items-start gap-6 lg:col-span-5">
          <SectionHeading
            id="faq-heading"
            eyebrow="FAQ"
            title="Pertanyaan yang sering diajukan"
            description="Belum menemukan jawaban yang kamu cari? Tanyakan langsung kepada tim kami."
            align="left"
          />
          <WhatsAppButton variant="secondary">Tanya via WhatsApp</WhatsAppButton>
        </div>

        <ul className="flex flex-col gap-3 lg:col-span-7">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            const buttonId = `${baseId}-q-${i}`;
            const panelId = `${baseId}-a-${i}`;
            return (
              <li
                key={faq.question}
                className={`rounded-2xl border bg-surface transition-colors ${
                  isOpen ? "border-brand-green/40 shadow-soft" : "border-border"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left text-base font-bold text-text-primary transition-colors hover:text-brand-green sm:px-6"
                  >
                    {faq.question}
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen ? "rotate-180 bg-brand-green text-white" : "bg-soft-yellow text-deep-green"
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="animate-fade-down"
                  hidden={!isOpen}
                >
                  <p className="px-5 pb-5 text-text-muted sm:px-6">{faq.answer}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
