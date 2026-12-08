"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Package, FileText, Users, Mail,
  BarChart3, Settings, Zap, LogOut, ChevronRight, Image, ExternalLink
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/blog", label: "Blog", icon: FileText },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/newsletter", label: "Newsletter", icon: Mail },
  { href: "/admin/media", label: "Media Library", icon: Image },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-[#F5F4F2] pt-16">
      {/* Sidebar */}
      <aside className="w-60 shrink-0 border-r border-black/8 bg-white fixed top-16 bottom-0 left-0 overflow-y-auto z-30 shadow-[1px_0_12px_rgba(0,0,0,0.04)]">
        <div className="p-4">
          {/* Brand */}
          <div className="flex items-center gap-2.5 px-3 py-2.5 mb-5 rounded-xl bg-[#FAFAF8] border border-black/5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#FF6B35] to-[#FF9F43] flex items-center justify-center shadow-[0_0_12px_rgba(255,107,53,0.3)]">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#0A0A0A]">SUACI Admin</p>
              <p className="text-[10px] text-[#9CA3AF]">Control Panel</p>
            </div>
          </div>

          <nav className="space-y-0.5">
            {NAV.map((item) => {
              const isActive = item.exact ? pathname === item.href : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group",
                    isActive
                      ? "bg-[rgba(255,107,53,0.08)] border border-[rgba(255,107,53,0.18)] text-[#FF6B35]"
                      : "text-[#6B7280] hover:text-[#0A0A0A] hover:bg-black/5"
                  )}
                >
                  <item.icon className={cn("w-4 h-4 shrink-0", isActive ? "text-[#FF6B35]" : "text-[#9CA3AF] group-hover:text-[#6B7280]")} />
                  {item.label}
                  {isActive && <ChevronRight className="w-3.5 h-3.5 ml-auto text-[#FF6B35]/60" />}
                </Link>
              );
            })}
          </nav>

          <div className="mt-6 pt-5 border-t border-black/6 space-y-0.5">
            <Link
              href="/"
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#6B7280] hover:text-[#0A0A0A] hover:bg-black/5 transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              View Site
            </Link>
            <Link
              href="/"
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#6B7280] hover:text-[#0A0A0A] hover:bg-black/5 transition-all"
            >
              <LogOut className="w-4 h-4" />
              Exit Admin
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-60 min-h-screen overflow-auto">
        {children}
      </main>
    </div>
  );
}
