import { Check } from "lucide-react";
import { introData } from "@/lib/data";

export function ProjectIntro() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="font-accent italic text-sage-600">{introData.eyebrow}</p>
            <h2 className="mt-3 font-display text-2xl font-bold leading-snug text-ink sm:text-[28px]">
              {introData.title}
            </h2>
          </div>
          <div>
            <p className="text-[15px] leading-[1.75] text-ink-soft">{introData.body}</p>
            <ul className="mt-6 space-y-3">
              {introData.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-ink">
                  <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-sage-100 text-sage-600">
                    <Check className="h-3 w-3" strokeWidth={2.5} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
    </section>
  );
}
