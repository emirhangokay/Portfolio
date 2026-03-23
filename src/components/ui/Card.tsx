"use client";

import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import { motion } from "framer-motion";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hover?: boolean;
  glow?: boolean;
  className?: string;
  noPadding?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    { children, hover = false, glow = false, className = "", noPadding = false, ...props },
    ref
  ) => {
    const base = [
      "bg-card border border-border rounded-xl",
      "transition-all duration-300 ease-in-out",
      noPadding ? "" : "p-6",
      glow ? "hover:border-accent/40 hover:shadow-accent-glow" : "hover:border-border/80",
      className,
    ].join(" ");

    if (hover) {
      return (
        <motion.div
          ref={ref}
          className={base}
          whileHover={{ y: -4, boxShadow: "0 16px 40px rgba(0,0,0,0.5)" }}
          transition={{ duration: 0.25 }}
          {...(props as React.ComponentProps<typeof motion.div>)}
        >
          {children}
        </motion.div>
      );
    }

    return (
      <div ref={ref} className={base} {...props}>
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

export default Card;
