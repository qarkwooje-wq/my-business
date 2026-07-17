"use client";

import { useState } from "react";
import { ChevronDown, ShieldCheck } from "lucide-react";
import { privacyData } from "@/lib/data";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function PrivacyAI() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-sage-50 py-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <AnimatedSection>
          <span className="inline-flex items-center gap-2 rounded-full bg-sage-100 px-3 py-1 text-xs font-semibold text-sage-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            {privacyData.eyebrow}
          </span>
          <h2 className="mt-4 font-display text-2xl font-bold leading-snug text-ink sm:text-[28px]">
            {privacyData.title}
          </h2>
        </AnimatedSection>

        <div className="mt-8 divide-y divide-sage-200 rounded-2xl border border-sage-200 bg-paper">
          {privacyData.items.map((item, i) => {
            const open = openIndex === i;
            return (
              <div key={item.label}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : i)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-base font-bold text-ink">{item.label}</span>
                  <ChevronDown
                    className={`h-4 w-4 flex-shrink-0 text-sage-600 transition-transform ${open ? "rotate-180" : ""}`}
                  />
                </button>
                {open && (
                  <p className="px-6 pb-6 text-sm leading-relaxed text-ink-soft">{item.body}</p>
                )}
              </div>
            );
          })}
        </div>

        <a
          href={privacyData.cta.href}
          className="mt-6 inline-block text-sm font-medium text-clay-600 underline underline-offset-4 hover:text-clay-700"
        >
          {privacyData.cta.label}
        </a>
      </div>
    </section>
  );
}
