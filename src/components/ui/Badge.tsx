"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { motion } from "framer-motion";

type BadgeVariant = "default" | "accent" | "tech" | "outline";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  variant?: BadgeVariant;
  color?: string;
  abbr?: string;
  animateHover?: boolean;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  default:
    "bg-border/60 text-text-secondary border border-border hover:border-accent/30 hover:text-text-primary",
  accent:
    "bg-accent/10 text-accent border border-accent/30 hover:bg-accent/20",
  tech: "bg-card text-text-secondary border border-border hover:border-accent/50 hover:text-text-primary hover:shadow-accent-glow",
  outline:
    "bg-transparent text-text-secondary border border-border hover:border-accent/50 hover:text-accent",
};

export function Badge({
  children,
  variant = "default",
  color,
  abbr,
  animateHover = false,
  className = "",
  ...props
}: BadgeProps) {
  const base = [
    "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium",
    "transition-all duration-200 ease-in-out cursor-default",
    variantStyles[variant],
    className,
  ].join(" ");

  const content = (
    <>
      {abbr && color && (
        <span
          className="inline-flex items-center justify-center w-4 h-4 rounded-sm text-[9px] font-bold text-white flex-shrink-0"
          style={{ backgroundColor: color }}
        >
          {abbr}
        </span>
      )}
      {children}
    </>
  );

  if (animateHover) {
    return (
      <motion.span
        className={base}
        whileHover={{ scale: 1.08, y: -1 }}
        whileTap={{ scale: 0.97 }}
        transition={{ duration: 0.15 }}
        {...(props as React.ComponentProps<typeof motion.span>)}
      >
        {content}
      </motion.span>
    );
  }

  return (
    <span className={base} {...props}>
      {content}
    </span>
  );
}

export default Badge;
