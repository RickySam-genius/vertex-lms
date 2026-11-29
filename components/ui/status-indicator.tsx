import { CheckCircleIcon, LockIcon, PlayCircleIcon } from "./icons";

export type StatusType =
  | "in-progress"
  | "completed"
  | "now-playing"
  | "locked";

export interface StatusIndicatorProps {
  status: StatusType;
  label?: string;
  className?: string;
}

const defaultLabels: Record<StatusType, string> = {
  "in-progress": "In Progress",
  completed: "Completed",
  "now-playing": "Now Playing",
  locked: "Locked",
};

export function StatusIndicator({
  status,
  label,
  className = "",
}: StatusIndicatorProps) {
  const text = label ?? defaultLabels[status];

  return (
    <span
      className={`inline-flex items-center gap-2 text-body font-medium text-neutral-900 ${className}`}
    >
      {status === "in-progress" ? (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 text-primary-500"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="12"
            cy="12"
            r="9"
            stroke="#FED7AA"
            strokeWidth="2.5"
          />
          <path
            d="M12 3a9 9 0 0 1 9 9"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      ) : null}

      {status === "completed" ? (
        <CheckCircleIcon className="h-5 w-5 text-success" />
      ) : null}

      {status === "now-playing" ? (
        <PlayCircleIcon variant="filled" className="h-5 w-5 text-primary-500" />
      ) : null}

      {status === "locked" ? (
        <LockIcon className="h-5 w-5 text-neutral-500" />
      ) : null}

      <span className={status === "locked" ? "text-neutral-500" : ""}>
        {text}
      </span>
    </span>
  );
}
