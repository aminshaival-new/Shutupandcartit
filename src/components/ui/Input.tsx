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
        <label className="text-sm font-medium text-[#0A0A0A]/70">{label}</label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]">{icon}</div>
        )}
        <input
          ref={ref}
          className={cn(
            "w-full h-11 rounded-[10px] border border-black/10 bg-white px-4 text-[#0A0A0A] placeholder:text-[#9CA3AF] text-sm shadow-sm",
            "focus:outline-none focus:border-[#FF6B35] focus:ring-2 focus:ring-[#FF6B35]/15",
            "transition-all duration-200",
            icon && "pl-10",
            error && "border-red-400/50 focus:border-red-500 focus:ring-red-500/20",
            className
          )}
          {...props}
        />
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
});
Input.displayName = "Input";

export { Input };
