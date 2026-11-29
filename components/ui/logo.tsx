import type { SVGProps } from "react";

interface VertexLogoProps {
  className?: string;
  markClassName?: string;
  showWordmark?: boolean;
}

export function VertexMark({
  className = "h-7 w-7",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M4.5 6.5L16 27.5L27.5 6.5H20.8L16 15.8L11.2 6.5H4.5Z"
        fill="#F97316"
      />
      <path
        d="M11.2 6.5L16 15.8L20.8 6.5H11.2Z"
        fill="#FDBA74"
        fillOpacity="0.45"
      />
    </svg>
  );
}

export function VertexLogo({
  className = "",
  markClassName = "h-7 w-7",
  showWordmark = true,
}: VertexLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <VertexMark className={markClassName} />
      {showWordmark ? (
        <span className="font-sans text-[22px] font-bold tracking-tight text-neutral-900">
          Vertex
        </span>
      ) : null}
    </span>
  );
}
