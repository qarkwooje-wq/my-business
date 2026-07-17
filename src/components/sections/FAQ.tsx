"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqData } from "@/lib/data";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
      <AnimatedSection>
        <p className="font-accent italic text-sage-600">FAQ</p>
        <h2 className="mt-3 font-display text-2xl font-bold leading-snug text-ink sm:text-[28px]">
          자주 묻는 질문
        </h2>
      </AnimatedSection>

      <div className="mt-8 divide-y divide-clay-100 rounded-2xl border border-clay-100 bg-paper">
        {faqData.map((item, i) => {
          const open = openIndex === i;
          return (
            <div key={item.q}>
              <button
                type="button"
                onClick={() => setOpenIndex(open ? null : i)}
                aria-expanded={open}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="text-[15px] font-semibold text-ink">{item.q}</span>
                <ChevronDown
                  className={`h-4 w-4 flex-shrink-0 text-clay-500 transition-transform ${open ? "rotate-180" : ""}`}
                />
              </button>
              {open && (
                <p className="px-6 pb-6 text-sm leading-relaxed text-ink-soft">{item.a}</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
