import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
};

const baseClasses =
  "inline-flex items-center justify-center rounded-2xl border text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/5 disabled:opacity-50 disabled:cursor-not-allowed";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "border-zinc-900 bg-zinc-900 px-5 py-2.5 text-white hover:bg-zinc-800",
  secondary:
    "border-zinc-300 bg-white px-5 py-2.5 text-zinc-900 hover:border-zinc-400 hover:bg-zinc-50",
  ghost:
    "border-transparent bg-transparent px-3 py-2 text-zinc-700 hover:bg-zinc-50",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4",
  md: "h-11 px-5",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${
        sizeClasses[size]
      } ${className ?? ""}`}
      {...props}
    >
      {children}
    </button>
  );
}

