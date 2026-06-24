import { cn } from "@/lib/utils";
import { forwardRef } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(({ className, label, error, icon, ...props }, ref) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label className="text-sm font-medium text-white/80">{label}</label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]">{icon}</div>
        )}
        <input
          ref={ref}
          className={cn(
            "w-full h-11 rounded-[10px] border border-[rgba(255,255,255,0.08)] bg-[#0F0F0F] px-4 text-white placeholder:text-[#9CA3AF] text-sm",
            "focus:outline-none focus:border-[#FF6B35] focus:ring-1 focus:ring-[#FF6B35]/30",
            "transition-all duration-200",
            icon && "pl-10",
            error && "border-red-500/50 focus:border-red-500 focus:ring-red-500/30",
            className
          )}
          {...props}
        />
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
});
Input.displayName = "Input";

export { Input };
