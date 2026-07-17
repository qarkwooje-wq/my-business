import { ArrowRight, Sparkles } from "lucide-react";
import { heroData } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { ConceptTile } from "@/components/ui/ConceptTile";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:pb-28">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-peach-100 px-4 py-1.5 text-xs font-semibold text-clay-700">
            <Sparkles className="h-3.5 w-3.5" />
            {heroData.badge}
          </span>

          <h1 className="mt-6 whitespace-pre-line font-display text-[28px] font-bold leading-[1.35] text-ink sm:text-4xl lg:text-[42px]">
            {heroData.title}
          </h1>

          <p className="mt-5 font-accent italic text-lg text-sage-600">{heroData.subtitle}</p>

          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-soft">
            {heroData.body}
          </p>

          <div className="mt-8">
            <Button href={heroData.primaryCta.href} size="lg">
              {heroData.primaryCta.label}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <ConceptTile
            icon={Sparkles}
            label="다시 만나는 세 장면"
            tone="peach"
            aspect="aspect-square"
            className="absolute -right-4 -top-6 w-36 rotate-3 shadow-lg sm:-right-8 sm:w-40"
          />
          <ImagePlaceholder
            variant="photo"
            caption="거리 스냅 대표 컷 (촬영 후 교체)"
            aspect="aspect-[4/5]"
            className="relative rotate-[-1.5deg] shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}
