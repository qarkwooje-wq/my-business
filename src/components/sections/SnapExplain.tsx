import { Camera, History, Compass } from "lucide-react";
import { snapCards } from "@/lib/data";
import { ConceptTile } from "@/components/ui/ConceptTile";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const icons = { present: Camera, past: History, future: Compass } as const;
const tones = { present: "clay", past: "sage", future: "peach" } as const;

export function SnapExplain() {
  return (
    <section id="snap" className="bg-paper-soft py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <AnimatedSection>
          <p className="font-accent italic text-sage-600">Three Scenes</p>
          <h2 className="mt-3 max-w-md font-display text-2xl font-bold leading-snug text-ink sm:text-[28px]">
            세 가지 시간, 세 가지 방식
          </h2>
        </AnimatedSection>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {snapCards.map((card, i) => (
            <AnimatedSection key={card.key} delay={i * 0.1}>
              <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-clay-100 bg-paper shadow-sm">
                <ConceptTile
                  icon={icons[card.key as keyof typeof icons]}
                  label={card.label}
                  tone={tones[card.key as keyof typeof tones]}
                  aspect="aspect-[16/10]"
                  className="rounded-none"
                />
                <div className="flex flex-1 flex-col gap-2 p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-clay-500">
                    {card.label}
                  </p>
                  <h3 className="font-display text-lg font-bold text-ink">{card.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-soft">{card.body}</p>
                  <p className="mt-auto pt-3 text-xs italic text-sage-600">{card.note}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
