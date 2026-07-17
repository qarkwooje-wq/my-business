import { Mail } from "lucide-react";
import { interviewData, teamData } from "@/lib/data";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";

export function InterviewRecruit() {
  return (
    <section id="apply" className="mx-auto max-w-2xl px-5 py-20 text-center sm:px-8">
      <AnimatedSection>
        <p className="font-accent italic text-sage-600">{interviewData.eyebrow}</p>
        <h2 className="mt-3 font-display text-2xl font-bold leading-snug text-ink sm:text-[28px]">
          {interviewData.title}
        </h2>
        <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-ink-soft">
          {interviewData.body}
        </p>
        <p className="mx-auto mt-4 max-w-md rounded-lg bg-peach-100 px-4 py-3 text-sm text-clay-700">
          {interviewData.note}
        </p>
        <div className="mt-8">
          <Button href={`mailto:${teamData.contactEmail}`} size="lg">
            <Mail className="mr-2 h-4 w-4" />
            이메일로 신청하기
          </Button>
        </div>
      </AnimatedSection>
    </section>
  );
}
