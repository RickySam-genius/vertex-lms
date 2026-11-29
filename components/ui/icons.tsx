import type { SVGProps } from "react";

export type IconVariant = "outline" | "filled";

export interface IconProps extends SVGProps<SVGSVGElement> {
  variant?: IconVariant;
}

const baseOutline = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const baseFilled = {
  viewBox: "0 0 24 24",
  fill: "currentColor",
};

export function BellIcon({
  variant = "outline",
  className = "h-5 w-5",
  ...props
}: IconProps) {
  if (variant === "filled") {
    return (
      <svg {...baseFilled} className={className} aria-hidden="true" {...props}>
        <path d="M12 2a7 7 0 0 0-7 7v4.29l-1.71 1.7A1 1 0 0 0 4 16.7h16a1 1 0 0 0 .71-1.71L19 13.29V9a7 7 0 0 0-7-7Zm0 20a3 3 0 0 1-2.83-2h5.66A3 3 0 0 1 12 22Z" />
      </svg>
    );
  }
  return (
    <svg {...baseOutline} className={className} aria-hidden="true" {...props}>
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  );
}

export function SearchIcon({
  variant = "outline",
  className = "h-5 w-5",
  ...props
}: IconProps) {
  if (variant === "filled") {
    return (
      <svg {...baseFilled} className={className} aria-hidden="true" {...props}>
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M10.5 3a7.5 7.5 0 1 0 4.54 13.46l4.25 4.25a1 1 0 0 0 1.42-1.42l-4.25-4.25A7.5 7.5 0 0 0 10.5 3ZM6 10.5a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0Z"
        />
      </svg>
    );
  }
  return (
    <svg {...baseOutline} className={className} aria-hidden="true" {...props}>
      <circle cx="11" cy="11" r="7.5" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export function PlayCircleIcon({
  variant = "outline",
  className = "h-5 w-5",
  ...props
}: IconProps) {
  if (variant === "filled") {
    return (
      <svg {...baseFilled} className={className} aria-hidden="true" {...props}>
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm-2 14.5v-9l6.5 4.5-6.5 4.5Z"
        />
      </svg>
    );
  }
  return (
    <svg {...baseOutline} className={className} aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9.5" />
      <polygon points="10 8.5 16 12 10 15.5 10 8.5" />
    </svg>
  );
}

export function DocumentIcon({
  variant = "outline",
  className = "h-5 w-5",
  ...props
}: IconProps) {
  if (variant === "filled") {
    return (
      <svg {...baseFilled} className={className} aria-hidden="true" {...props}>
        <path d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.41a2 2 0 0 0-.59-1.41l-4.41-4.41A2 2 0 0 0 13.59 2H6Zm2 10a1 1 0 0 1 1-1h6a1 1 0 1 1 0 2H9a1 1 0 0 1-1-1Zm1 3a1 1 0 1 0 0 2h4a1 1 0 1 0 0-2H9Z" />
      </svg>
    );
  }
  return (
    <svg {...baseOutline} className={className} aria-hidden="true" {...props}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="8" y1="13" x2="16" y2="13" />
      <line x1="8" y1="17" x2="13" y2="17" />
    </svg>
  );
}

export function BookmarkIcon({
  variant = "outline",
  className = "h-5 w-5",
  ...props
}: IconProps) {
  if (variant === "filled") {
    return (
      <svg {...baseFilled} className={className} aria-hidden="true" {...props}>
        <path d="M6 3a2 2 0 0 0-2 2v16l8-4 8 4V5a2 2 0 0 0-2-2H6Z" />
      </svg>
    );
  }
  return (
    <svg {...baseOutline} className={className} aria-hidden="true" {...props}>
      <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
    </svg>
  );
}

export function LevelBarsIcon({
  variant = "outline",
  className = "h-5 w-5",
  ...props
}: IconProps) {
  if (variant === "filled") {
    return (
      <svg {...baseFilled} className={className} aria-hidden="true" {...props}>
        <rect x="3" y="14" width="4" height="6" rx="1" />
        <rect x="10" y="9" width="4" height="11" rx="1" />
        <rect x="17" y="4" width="4" height="16" rx="1" />
      </svg>
    );
  }
  return (
    <svg {...baseOutline} className={className} aria-hidden="true" {...props}>
      <rect x="3" y="14" width="4" height="6" rx="1" />
      <rect x="10" y="9" width="4" height="11" rx="1" />
      <rect x="17" y="4" width="4" height="16" rx="1" />
    </svg>
  );
}

export function ClockIcon({
  variant = "outline",
  className = "h-5 w-5",
  ...props
}: IconProps) {
  if (variant === "filled") {
    return (
      <svg {...baseFilled} className={className} aria-hidden="true" {...props}>
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm1 5a1 1 0 1 0-2 0v5a1 1 0 0 0 .45.83l3.2 2.13a1 1 0 1 0 1.1-1.66L13 11.46V7Z"
        />
      </svg>
    );
  }
  return (
    <svg {...baseOutline} className={className} aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9.5" />
      <polyline points="12 7 12 12 15.5 14" />
    </svg>
  );
}

export function UserIcon({
  variant = "outline",
  className = "h-5 w-5",
  ...props
}: IconProps) {
  if (variant === "filled") {
    return (
      <svg {...baseFilled} className={className} aria-hidden="true" {...props}>
        <path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 2c-4.42 0-8 2.24-8 5v1a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1c0-2.76-3.58-5-8-5Z" />
      </svg>
    );
  }
  return (
    <svg {...baseOutline} className={className} aria-hidden="true" {...props}>
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

export function ChevronRightIcon({
  className = "h-5 w-5",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg {...baseOutline} className={className} aria-hidden="true" {...props}>
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

export function ChevronLeftIcon({
  className = "h-5 w-5",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg {...baseOutline} className={className} aria-hidden="true" {...props}>
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

export function ChevronDownIcon({
  className = "h-5 w-5",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg {...baseOutline} className={className} aria-hidden="true" {...props}>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export function ExternalLinkIcon({
  className = "h-4 w-4",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg {...baseOutline} className={className} aria-hidden="true" {...props}>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

export function CheckCircleIcon({
  className = "h-5 w-5",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg {...baseOutline} className={className} aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9.5" />
      <polyline points="8.5 12.5 11 15 15.5 9.5" />
    </svg>
  );
}

export function LockIcon({
  className = "h-5 w-5",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg {...baseOutline} className={className} aria-hidden="true" {...props}>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

export function ModulesIcon({
  className = "h-4 w-4",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg {...baseOutline} className={className} aria-hidden="true" {...props}>
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
    </svg>
  );
}
