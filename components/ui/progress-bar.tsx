export interface ProgressBarProps {
  value: number;
  label?: string;
  className?: string;
}

export function ProgressBar({
  value,
  label,
  className = "",
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  const displayLabel = label ?? `${clamped}% complete`;

  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={displayLabel}
        className="h-2 flex-1 overflow-hidden rounded-full bg-primary-100"
      >
        <div
          className="h-full rounded-full bg-primary-500 transition-all duration-300"
          style={{ width: `${clamped}%` }}
        />
      </div>
      <span className="shrink-0 text-body font-medium tabular-nums text-neutral-700">
        {displayLabel}
      </span>
    </div>
  );
}
