import { processSteps } from "@/lib/data";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const perforation = (holeColor: string) => ({
  backgroundImage: `radial-gradient(circle, ${holeColor} 3px, transparent 3.2px)`,
  backgroundSize: "22px 100%",
  backgroundRepeat: "repeat-x",
  backgroundPosition: "center",
});

export function ProcessTimeline() {
  return (
    <section id="process" className="relative bg-sage-500 py-24 text-paper">
      <div className="absolute inset-x-0 top-0 h-3" style={perforation("var(--color-clay-50)")} />
      <div className="absolute inset-x-0 bottom-0 h-3" style={perforation("var(--color-peach-50)")} />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <AnimatedSection>
          <p className="font-accent italic text-sage-100">Process</p>
          <h2 className="mt-3 max-w-md font-display text-2xl font-bold leading-snug sm:text-[28px]">
            이렇게 진행돼요
          </h2>
        </AnimatedSection>

        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <AnimatedSection key={step.n} delay={i * 0.05}>
              <li className="border-l-2 border-sage-300/50 pl-5">
                <span className="font-accent italic text-2xl text-peach-300">{step.n}</span>
                <p className="mt-2 font-display text-base font-bold">{step.label}</p>
                <p className="mt-1 text-sm text-sage-100">{step.detail}</p>
              </li>
            </AnimatedSection>
          ))}
        </ol>
      </div>
    </section>
  );
}
