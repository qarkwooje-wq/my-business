import { resultsExampleData } from "@/lib/data";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function ResultsExample() {
  return (
    <section className="bg-clay-50">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <AnimatedSection>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
            <div>
              <p className="font-accent italic text-sage-600">{resultsExampleData.eyebrow}</p>
              <h2 className="mt-3 font-display text-2xl font-bold leading-snug text-ink sm:text-[28px]">
                {resultsExampleData.title}
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-soft">
                {resultsExampleData.body}
              </p>
              <p className="mt-4 text-xs italic text-ink-faint">{resultsExampleData.note}</p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <ImagePlaceholder variant="photo" aspect="aspect-[3/4]" className="col-span-1" />
              <ImagePlaceholder variant="ai" aspect="aspect-[3/4]" className="col-span-1" />
              <ImagePlaceholder variant="ai" aspect="aspect-[3/4]" className="col-span-1" />
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
