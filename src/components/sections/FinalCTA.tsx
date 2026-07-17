import { finalCtaData } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function FinalCTA() {
  return (
    <section className="bg-clay-500 py-20 text-paper">
      <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
        <AnimatedSection>
          <h2 className="whitespace-pre-line font-display text-2xl font-bold leading-snug sm:text-[32px]">
            {finalCtaData.title}
          </h2>
          <div className="mt-8">
            <Button href={finalCtaData.cta.href} size="lg" className="bg-paper text-clay-700 hover:bg-paper-soft">
              {finalCtaData.cta.label}
            </Button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
