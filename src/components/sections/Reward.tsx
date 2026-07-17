import { Gift } from "lucide-react";
import { rewardData } from "@/lib/data";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function Reward() {
  return (
    <section id="reward" className="bg-peach-50 py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <AnimatedSection>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-clay-100 px-3 py-1 text-xs font-semibold text-clay-700">
                <Gift className="h-3.5 w-3.5" />
                {rewardData.eyebrow}
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold leading-snug text-ink sm:text-[28px]">
                {rewardData.title}
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-soft">
                {rewardData.body}
              </p>
              <p className="mt-4 max-w-md text-xs italic text-ink-faint">{rewardData.note}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <ImagePlaceholder variant="photo" caption="보정본 예시" />
              <ImagePlaceholder variant="photo" caption="보정본 예시" className="mt-6" />
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
