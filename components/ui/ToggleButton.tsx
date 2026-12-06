"use client";

import React, { useState } from "react";

export type ToggleButtonVariant = "pill" | "outline" | "switch";
export type ToggleButtonSize = "sm" | "md" | "lg";

export interface ToggleButtonProps
  extends Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "onChange" | "defaultChecked"
  > {
  /** Controlled pressed/checked state */
  pressed?: boolean;
  /** Initial state when uncontrolled */
  defaultPressed?: boolean;
  /** Callback fired when toggle state changes */
  onPressedChange?: (pressed: boolean) => void;
  /** Visual variant */
  variant?: ToggleButtonVariant;
  /** Dimensions */
  size?: ToggleButtonSize;
  /** Optional label displayed beside a switch or inside button */
  label?: string;
  /** Optional helper description (used with switch variant) */
  description?: string;
  /** Optional label when active/pressed */
  pressedLabel?: string;
  /** Optional label when inactive/unpressed */
  unpressedLabel?: string;
  /** Optional icon rendered before label */
  icon?: React.ReactNode;
}

const pillSizes: Record<ToggleButtonSize, string> = {
  sm: "h-8 px-3 text-xs gap-1.5 rounded-full",
  md: "h-9 px-4 text-sm gap-2 rounded-full",
  lg: "h-11 px-5 text-base gap-2 rounded-full",
};

const outlineSizes: Record<ToggleButtonSize, string> = {
  sm: "h-8 px-3 text-xs gap-1.5 rounded-full",
  md: "h-9 px-4 text-sm gap-2 rounded-full",
  lg: "h-11 px-5 text-base gap-2 rounded-full",
};

const switchTrackSizes: Record<
  ToggleButtonSize,
  { track: string; thumb: string; translate: string }
> = {
  sm: { track: "h-5 w-9", thumb: "h-3.5 w-3.5", translate: "translate-x-4" },
  md: { track: "h-6 w-11", thumb: "h-4 w-4", translate: "translate-x-5" },
  lg: { track: "h-7 w-14", thumb: "h-5 w-5", translate: "translate-x-7" },
};

export const ToggleButton = React.forwardRef<
  HTMLButtonElement,
  ToggleButtonProps
>(function ToggleButton(
  {
    pressed: controlledPressed,
    defaultPressed = false,
    onPressedChange,
    variant = "pill",
    size = "md",
    label,
    description,
    pressedLabel,
    unpressedLabel,
    icon,
    disabled = false,
    className = "",
    children,
    onClick,
    ...props
  },
  ref
) {
  const [internalPressed, setInternalPressed] = useState(defaultPressed);
  const isControlled = controlledPressed !== undefined;
  const isPressed = isControlled ? controlledPressed : internalPressed;

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;
    const next = !isPressed;
    if (!isControlled) {
      setInternalPressed(next);
    }
    onPressedChange?.(next);
    onClick?.(e);
  };

  const displayText =
    (isPressed ? pressedLabel : unpressedLabel) ?? children ?? label;

  if (variant === "switch") {
    const dims = switchTrackSizes[size];
    return (
      <div
        className={`inline-flex items-center gap-3 ${disabled ? "opacity-50 pointer-events-none" : ""
          } ${className}`}
      >
        <button
          ref={ref}
          type="button"
          role="switch"
          aria-checked={isPressed}
          disabled={disabled}
          onClick={handleToggle}
          className={`relative inline-flex shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-neutral-950 ${dims.track
            } ${isPressed
              ? "bg-primary"
              : "bg-surface-container-highest border-outline"
            }`}
          {...props}
        >
          <span
            aria-hidden="true"
            className={`pointer-events-none inline-block transform rounded-full shadow-md-1 ring-0 transition-all duration-200 ${
              dims.thumb
            } ${
              isPressed
                ? `${dims.translate} bg-on-primary`
                : "translate-x-0.5 bg-outline"
            }`}
          />
        </button>

        {(displayText || description) && (
          <div className="flex flex-col text-left">
            {displayText && (
              <span className="text-sm font-medium text-on-surface leading-tight">
                {displayText}
              </span>
            )}
            {description && (
              <span className="text-xs text-on-surface-variant mt-0.5">
                {description}
              </span>
            )}
          </div>
        )}
      </div>
    );
  }

  const sizeClass = variant === "pill" ? pillSizes[size] : outlineSizes[size];

  const stateClasses =
    variant === "pill"
      ? isPressed
        ? "bg-secondary-container text-on-secondary-container hover:shadow-md-1"
        : "border border-outline bg-transparent text-on-surface-variant hover:bg-on-surface/8"
      : isPressed
        ? "border border-transparent bg-secondary-container text-on-secondary-container font-medium hover:shadow-md-1"
        : "border border-outline bg-transparent text-on-surface-variant hover:bg-on-surface/8";

  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={isPressed}
      disabled={disabled}
      onClick={handleToggle}
      className={`inline-flex items-center justify-center font-medium transition-all duration-150 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ripple disabled:opacity-50 disabled:pointer-events-none ${sizeClass} ${stateClasses} ${className}`}
      {...props}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {variant === "outline" && !icon && (
        <span
          aria-hidden="true"
          className={`h-2 w-2 rounded-full transition-colors ${isPressed
            ? "bg-emerald-600 dark:bg-emerald-400"
            : "bg-neutral-400 dark:bg-neutral-600"
            }`}
        />
      )}
      {displayText && <span>{displayText}</span>}
    </button>
  );
});

export default ToggleButton;

