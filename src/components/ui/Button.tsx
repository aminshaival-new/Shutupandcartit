"use client";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { forwardRef } from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline" | "danger";
  size?: "sm" | "md" | "lg" | "xl";
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", loading, icon, iconPosition = "left", children, disabled, ...props }, ref) => {
    const base = "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAF8] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none relative overflow-hidden";

    const variants = {
      primary: "bg-gradient-to-r from-[#FF6B35] to-[#FF9F43] text-white rounded-[10px] hover:shadow-[0_0_28px_rgba(255,107,53,0.4)] hover:scale-[1.02] active:scale-[0.98]",
      secondary: "bg-white text-[#0A0A0A] border border-[rgba(0,0,0,0.12)] rounded-[10px] hover:bg-[#F8F7F5] hover:border-[rgba(255,107,53,0.3)] shadow-sm active:scale-[0.98]",
      ghost: "text-[#0A0A0A] hover:bg-black/6 rounded-[10px] active:scale-[0.98]",
      outline: "border border-[rgba(255,107,53,0.45)] text-[#FF6B35] rounded-[10px] hover:bg-[rgba(255,107,53,0.08)] active:scale-[0.98]",
      danger: "bg-red-500 text-white rounded-[10px] hover:bg-red-400 active:scale-[0.98]",
    };

    const sizes = {
      sm: "h-8 px-3 text-sm",
      md: "h-10 px-5 text-sm",
      lg: "h-12 px-6 text-base",
      xl: "h-14 px-8 text-lg",
    };

    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.97 }}
        className={cn(base, variants[variant], sizes[size], className)}
        disabled={disabled || loading}
        {...(props as React.ComponentProps<typeof motion.button>)}
      >
        {loading ? (
          <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        ) : icon && iconPosition === "left" ? icon : null}
        {children}
        {!loading && icon && iconPosition === "right" ? icon : null}
      </motion.button>
    );
  }
);
Button.displayName = "Button";

export { Button };
