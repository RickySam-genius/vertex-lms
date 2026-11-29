import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "tertiary" | "text";
export type ButtonSize = "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  trailingIcon?: ReactNode;
  leadingIcon?: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary-500 text-white hover:bg-primary-600 focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-2 disabled:bg-primary-100 disabled:text-primary-300",
  secondary:
    "bg-white text-primary-500 border border-primary-300 hover:bg-primary-100/60 hover:border-primary-400 focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-2 disabled:border-neutral-200 disabled:text-neutral-300 disabled:bg-white",
  tertiary:
    "bg-white text-neutral-900 border border-neutral-200 hover:bg-neutral-50 hover:border-neutral-300 focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-2 disabled:text-neutral-300 disabled:border-neutral-200 disabled:bg-white",
  text:
    "bg-transparent text-primary-500 hover:text-primary-600 focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-2 disabled:text-primary-200",
};

const sizeClasses: Record<ButtonSize, string> = {
  md: "h-11 px-3 text-body",
  lg: "h-11 px-4 text-body",
};

export function Button({
  variant = "primary",
  size = "lg",
  leadingIcon,
  trailingIcon,
  className = "",
  children,
  type = "button",
  ...props
}: ButtonProps) {
  const paddingClass =
    variant === "text" ? "h-11 px-1 text-body" : sizeClasses[size];

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-[12px] font-medium transition-colors duration-150 cursor-pointer disabled:cursor-not-allowed ${paddingClass} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {leadingIcon ? <span className="shrink-0">{leadingIcon}</span> : null}
      <span>{children}</span>
      {trailingIcon ? <span className="shrink-0">{trailingIcon}</span> : null}
    </button>
  );
}
