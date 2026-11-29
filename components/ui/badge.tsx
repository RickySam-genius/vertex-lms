import type { ReactNode } from "react";

export type BadgeVariant = "video" | "lesson" | "popular";

export interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
}

const badgeStyles: Record<BadgeVariant, string> = {
  video: "bg-primary-100 text-primary-600",
  lesson: "bg-lesson-bg text-lesson-text",
  popular: "bg-primary-100 text-primary-600",
};

export function Badge({
  variant = "video",
  children,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-[6px] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${badgeStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
