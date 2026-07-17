import { Camera, Sparkles, ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";

const variants = {
  photo: {
    icon: Camera,
    label: "실제 촬영 예정",
  },
  ai: {
    icon: Sparkles,
    label: "AI 제작 예정",
  },
  none: {
    icon: ImageOff,
    label: "이미지 준비 중",
  },
};

interface ImagePlaceholderProps {
  variant?: keyof typeof variants;
  caption?: string;
  aspect?: string;
  className?: string;
}

/**
 * 실제 자산(거리 스냅, AI 샘플)이 아직 없는 자리를 표시하는 플레이스홀더.
 * 준비 상태를 숨기지 않고 그대로 드러내기 위한 용도.
 */
export function ImagePlaceholder({
  variant = "photo",
  caption,
  aspect = "aspect-[4/5]",
  className,
}: ImagePlaceholderProps) {
  const { icon: Icon, label } = variants[variant];
  return (
    <div
      className={cn(
        aspect,
        "flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-clay-200 bg-clay-50/60 p-6 text-center",
        className
      )}
    >
      <Icon className="h-6 w-6 text-clay-400" strokeWidth={1.5} />
      <p className="text-xs font-medium tracking-wide text-clay-500">{label}</p>
      {caption && <p className="text-xs text-ink-faint">{caption}</p>}
    </div>
  );
}
