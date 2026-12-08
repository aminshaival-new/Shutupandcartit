import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "primary" | "success" | "warning" | "danger" | "outline";
  size?: "sm" | "md";
  className?: string;
}

export function Badge({ children, variant = "default", size = "sm", className }: BadgeProps) {
  const variants = {
    default: "bg-black/6 text-[#0A0A0A]/70",
    primary: "bg-gradient-to-r from-[#FF6B35] to-[#FF9F43] text-white",
    success: "bg-[#16A34A]/10 text-[#16A34A] border border-[#16A34A]/20",
    warning: "bg-[#FF9F43]/12 text-[#D97706] border border-[#FF9F43]/25",
    danger: "bg-red-500/10 text-red-600 border border-red-500/20",
    outline: "border border-[rgba(255,107,53,0.45)] text-[#FF6B35]",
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
