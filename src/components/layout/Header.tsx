"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Menu, X, Zap, Bell } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/products", label: "Products" },
  { href: "/deals", label: "Deals 🔥" },
  { href: "/blog", label: "Blog" },
  { href: "/newsletter", label: "Newsletter" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-white/95 backdrop-blur-xl border-b border-black/5 shadow-[0_2px_20px_rgba(0,0,0,0.07)]"
            : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF6B35] to-[#FF9F43] flex items-center justify-center shadow-[0_0_20px_rgba(255,107,53,0.35)] group-hover:shadow-[0_0_28px_rgba(255,107,53,0.55)] transition-shadow duration-300">
                <Zap className="text-white" style={{ width: 16, height: 16 }} />
              </div>
              <span className="font-bold text-sm tracking-tight hidden sm:block">
                <span className="text-gradient">SHUTUP</span>
                <span className="text-[#0A0A0A]">ANDCARTIT</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200",
                    pathname === link.href
                      ? "text-[#FF6B35] bg-[rgba(255,107,53,0.08)]"
                      : "text-[#6B7280] hover:text-[#0A0A0A] hover:bg-black/5"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right Side */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 text-[#6B7280] hover:text-[#0A0A0A] hover:bg-black/5 rounded-lg transition-all duration-200"
                aria-label="Search"
              >
                <Search style={{ width: 20, height: 20 }} />
              </button>

              <Link
                href="/deals"
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[rgba(255,107,53,0.1)] border border-[rgba(255,107,53,0.25)] text-[#FF6B35] rounded-lg hover:bg-[rgba(255,107,53,0.18)] transition-all duration-200"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B35] animate-pulse" />
                Live Deals
              </Link>

              <Link href="/auth/login" className="hidden md:block">
                <Button variant="secondary" size="sm">Sign In</Button>
              </Link>

              <Link href="/newsletter" className="hidden md:block">
                <Button size="sm">
                  <Bell style={{ width: 14, height: 14 }} />
                  Get Alerts
                </Button>
              </Link>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 text-[#6B7280] hover:text-[#0A0A0A] hover:bg-black/5 rounded-lg transition-all"
                aria-label="Menu"
              >
                {mobileOpen ? <X style={{ width: 20, height: 20 }} /> : <Menu style={{ width: 20, height: 20 }} />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-40 bg-white/98 backdrop-blur-xl border-b border-black/5 shadow-lg md:hidden"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-4 py-3 text-base font-medium rounded-xl transition-all",
                    pathname === link.href
                      ? "text-[#FF6B35] bg-[rgba(255,107,53,0.08)]"
                      : "text-[#0A0A0A] hover:bg-black/5"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex gap-2 mt-2 pt-2 border-t border-black/5">
                <Link href="/auth/login" className="flex-1">
                  <Button variant="secondary" size="md" className="w-full">Sign In</Button>
                </Link>
                <Link href="/newsletter" className="flex-1">
                  <Button size="md" className="w-full">Get Alerts</Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/30 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.96, y: -16, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.96, y: -16, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-2xl bg-white border border-black/8 rounded-2xl overflow-hidden shadow-[0_25px_80px_rgba(0,0,0,0.18)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 px-5 py-4 border-b border-black/6">
                <Search className="text-[#6B7280] shrink-0" style={{ width: 20, height: 20 }} />
                <input
                  autoFocus
                  placeholder="Search products, deals, reviews..."
                  className="flex-1 bg-transparent text-[#0A0A0A] placeholder:text-[#9CA3AF] text-base focus:outline-none"
                />
                <button
                  onClick={() => setSearchOpen(false)}
                  className="text-[#6B7280] hover:text-[#0A0A0A] transition-colors text-sm border border-black/10 px-2 py-0.5 rounded"
                >
                  ESC
                </button>
              </div>
              <div className="p-4">
                <p className="text-sm text-[#9CA3AF] text-center py-6">
                  Start typing to search 2,800+ products and reviews...
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
