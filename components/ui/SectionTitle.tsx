import { cn } from "@/lib/utils";

export function SectionTitle({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={cn(
        "text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl md:text-5xl lg:text-6xl lg:leading-[1.08]",
        className
      )}
    >
      {children}
    </h2>
  );
}
