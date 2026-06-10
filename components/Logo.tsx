import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  size = "default",
}: {
  className?: string;
  size?: "default" | "large";
}) {
  const isLarge = size === "large";
  const iconSize = isLarge ? 44 : 38;
  const textHeight = isLarge ? 32 : 26;

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <Image
        src="/logo1.png"
        alt=""
        width={iconSize}
        height={iconSize}
        className="shrink-0 object-contain"
        style={{ width: iconSize, height: iconSize }}
        priority
        unoptimized
      />
      <Image
        src="/logo.png"
        alt="SoftiLab"
        width={isLarge ? 160 : 130}
        height={textHeight}
        className="shrink-0 object-contain"
        style={{ height: textHeight, width: "auto", maxWidth: isLarge ? 160 : 130 }}
        priority
        unoptimized
      />
    </div>
  );
}
