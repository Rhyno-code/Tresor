"use client";

import React from "react";
import Link from "next/link";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "danger";

export type ButtonSize = "sm" | "md" | "lg" | "icon";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style variant */
  variant?: ButtonVariant;
  /** Button dimensions and text size */
  size?: ButtonSize;
  /** Shows a loading spinner and disables interaction */
  isLoading?: boolean;
  /** Optional text displayed while loading */
  loadingText?: string;
  /** Icon rendered before button text */
  leftIcon?: React.ReactNode;
  /** Icon rendered after button text */
  rightIcon?: React.ReactNode;
  /** Stretch button to full container width */
  fullWidth?: boolean;
  /** When provided, renders as a Next.js Link styled as a Button */
  href?: string;
}

/* Material 3 buttons: filled, tonal, outlined, text, + error. Fully-rounded shape. */
const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-on-primary hover:shadow-md-1 hover:bg-primary/92 active:bg-primary/88",
  secondary:
    "bg-secondary-container text-on-secondary-container hover:shadow-md-1 hover:brightness-[0.97]",
  outline:
    "border border-outline bg-transparent text-primary hover:bg-primary/8 active:bg-primary/12",
  ghost:
    "bg-transparent text-primary hover:bg-primary/8 active:bg-primary/12",
  danger:
    "bg-error text-on-error hover:shadow-md-1 hover:bg-error/92 active:bg-error/88",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-8 px-4 text-xs rounded-full gap-1.5",
  md: "h-10 px-6 text-sm rounded-full gap-2",
  lg: "h-12 px-8 text-base rounded-full gap-2.5",
  icon: "h-10 w-10 p-0 rounded-full",
};

function Spinner({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      className={`animate-spin ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3.5"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = "primary",
      size = "md",
      isLoading = false,
      loadingText,
      leftIcon,
      rightIcon,
      fullWidth = false,
      href,
      disabled,
      className = "",
      children,
      type = "button",
      ...props
    },
    ref
  ) {
    const baseClasses =
      "inline-flex items-center justify-center font-medium transition-all duration-150 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ripple disabled:opacity-50 disabled:pointer-events-none";

    const combinedClasses = [
      baseClasses,
      variantStyles[variant],
      sizeStyles[size],
      fullWidth ? "w-full" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    const content = (
      <>
        {isLoading ? (
          <Spinner className={size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"} />
        ) : (
          leftIcon && <span className="shrink-0">{leftIcon}</span>
        )}
        {isLoading && loadingText ? (
          <span>{loadingText}</span>
        ) : (
          children && <span>{children}</span>
        )}
        {!isLoading && rightIcon && (
          <span className="shrink-0">{rightIcon}</span>
        )}
      </>
    );

    if (href && !disabled && !isLoading) {
      return (
        <Link href={href} className={combinedClasses}>
          {content}
        </Link>
      );
    }

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        aria-busy={isLoading || undefined}
        className={combinedClasses}
        {...props}
      >
        {content}
      </button>
    );
  }
);

export default Button;

