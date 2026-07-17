import { Navbar } from "@/components/layout/Navbar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Hero } from "@/components/sections/Hero";
import { ProjectIntro } from "@/components/sections/ProjectIntro";
import { SnapExplain } from "@/components/sections/SnapExplain";
import { ResultsExample } from "@/components/sections/ResultsExample";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { Reward } from "@/components/sections/Reward";
import { FAQ } from "@/components/sections/FAQ";
import { InstagramSection } from "@/components/sections/InstagramSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProjectIntro />
        <SnapExplain />
        <ResultsExample />
        <ProcessTimeline />
        <Reward />
        <FAQ />
        <InstagramSection />
      </main>
      <SiteFooter />
    </>
  );
}
