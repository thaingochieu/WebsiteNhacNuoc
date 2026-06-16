import { cn } from "@/lib/utils";

interface GradientBadgeProps {
  label: string;
  variant?: string;
  className?: string;
}

// Flat monochrome tag — no gradient
export function GradientBadge({ label, className }: GradientBadgeProps) {
  return (
    <span
      className={cn(
        "inline-block px-2 py-0.5 rounded border border-blue-200 bg-blue-50 text-blue-700 text-xs font-mono uppercase tracking-wider",
        className
      )}
    >
      {label}
    </span>
  );
}
