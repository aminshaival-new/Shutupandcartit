import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "primary" | "success" | "warning" | "danger" | "outline";
  size?: "sm" | "md";
  className?: string;
}

export function Badge({ children, variant = "default", size = "sm", className }: BadgeProps) {
  const variants = {
    default: "bg-white/10 text-white/80",
    primary: "bg-gradient-to-r from-[#FF6B35] to-[#FF9F43] text-white",
    success: "bg-[#00C853]/20 text-[#00C853] border border-[#00C853]/30",
    warning: "bg-[#FF9F43]/20 text-[#FF9F43] border border-[#FF9F43]/30",
    danger: "bg-red-500/20 text-red-400 border border-red-500/30",
    outline: "border border-[rgba(255,107,53,0.5)] text-[#FF6B35]",
  };

  const sizes = {
    sm: "text-xs px-2 py-0.5 rounded-md",
    md: "text-sm px-3 py-1 rounded-lg",
  };

  return (
    <span className={cn("inline-flex items-center gap-1 font-semibold", variants[variant], sizes[size], className)}>
      {children}
    </span>
  );
}
