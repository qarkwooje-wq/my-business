import { Instagram } from "lucide-react";
import { instagramData } from "@/lib/data";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

export function InstagramSection() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <AnimatedSection>
        <div className="flex flex-col items-center gap-6 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-peach-100 text-clay-600">
            <Instagram className="h-5 w-5" />
          </span>
          <h2 className="font-display text-2xl font-bold text-ink sm:text-[28px]">
            {instagramData.title}
          </h2>
          <p className="max-w-md text-[15px] text-ink-soft">{instagramData.body}</p>
          <a
            href={instagramData.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-clay-600 underline underline-offset-4 hover:text-clay-700"
          >
            {instagramData.handle}
          </a>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <ImagePlaceholder key={i} variant="photo" aspect="aspect-square" />
          ))}
        </div>
      </AnimatedSection>
    </section>
  );
}
