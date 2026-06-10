import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "font-mono-label mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-primary sm:text-base",
        className
      )}
    >
      {children}
    </p>
  );
}
