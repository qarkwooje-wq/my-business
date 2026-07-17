import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const tones = {
  clay: "from-clay-200 via-clay-100 to-paper-soft text-clay-600",
  sage: "from-sage-200 via-sage-100 to-paper-soft text-sage-600",
  peach: "from-peach-300 via-peach-100 to-paper-soft text-peach-700",
};

interface ConceptTileProps {
  icon: LucideIcon;
  label: string;
  tone?: keyof typeof tones;
  aspect?: string;
  className?: string;
}

/**
 * 실제 촬영본이 없는 자리를 위해 만든 추상 그래픽 타일.
 * Lucide 아이콘 + 그라데이션으로 구성한 자체 제작 콘셉트 아트.
 */
export function ConceptTile({
  icon: Icon,
  label,
  tone = "clay",
  aspect = "aspect-[4/5]",
  className,
}: ConceptTileProps) {
  return (
    <div
      className={cn(
        aspect,
        "relative flex flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-br p-6 text-center shadow-sm",
        tones[tone],
        className
      )}
    >
      <Icon className="h-9 w-9" strokeWidth={1.25} />
      <p className="font-display text-base">{label}</p>
      <span className="absolute bottom-3 right-3 text-[10px] font-accent italic tracking-wide opacity-60">
        concept
      </span>
    </div>
  );
}
