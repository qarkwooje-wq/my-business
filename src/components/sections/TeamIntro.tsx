import { Mail } from "lucide-react";
import { teamData } from "@/lib/data";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

export function TeamIntro() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <AnimatedSection>
        <div className="grid gap-10 rounded-2xl border border-clay-100 bg-paper p-8 shadow-sm sm:p-12 lg:grid-cols-[0.7fr_1fr] lg:items-center lg:gap-14">
          <ImagePlaceholder variant="photo" caption="팀/운영 주체 사진" aspect="aspect-[4/3]" />
          <div>
            <p className="font-accent italic text-sage-600">{teamData.eyebrow}</p>
            <h2 className="mt-3 font-display text-2xl font-bold leading-snug text-ink sm:text-[28px]">
              {teamData.title}
            </h2>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink-soft">
              {teamData.body}
            </p>
            <a
              href={`mailto:${teamData.contactEmail}`}
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-clay-600 hover:text-clay-700"
            >
              <Mail className="h-4 w-4" />
              {teamData.contactEmail}
            </a>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}
