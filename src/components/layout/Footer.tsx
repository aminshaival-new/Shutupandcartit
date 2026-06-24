import Link from "next/link";
import { Zap, Rss, Heart, Globe } from "lucide-react";

const FOOTER_LINKS = {
  Products: [
    { label: "All Products", href: "/products" },
    { label: "Tech", href: "/products?category=tech" },
    { label: "AI Tools", href: "/products?category=ai-tools" },
    { label: "Gaming", href: "/products?category=gaming" },
    { label: "Fitness", href: "/products?category=fitness" },
    { label: "Home", href: "/products?category=home" },
  ],
  Deals: [
    { label: "Today's Deals", href: "/deals" },
    { label: "Flash Deals", href: "/deals#flash" },
    { label: "Limited Offers", href: "/deals#limited" },
    { label: "Trending", href: "/deals#trending" },
  ],
  Company: [
    { label: "Blog", href: "/blog" },
    { label: "Newsletter", href: "/newsletter" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Admin", href: "/admin" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
    { label: "Cookie Policy", href: "/cookies" },
  ],
};

const SOCIAL_LINKS = [
  { icon: Globe, href: "https://twitter.com/shutupandcartit", label: "X (Twitter)" },
  { icon: Globe, href: "https://instagram.com/shutupandcartit", label: "Instagram" },
  { icon: Globe, href: "https://youtube.com/shutupandcartit", label: "YouTube" },
  { icon: Rss, href: "/blog/rss.xml", label: "RSS" },
];

export function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-[rgba(255,255,255,0.06)] mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter CTA Strip */}
        <div className="py-10 border-b border-[rgba(255,255,255,0.06)]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-white">Never miss a deal again.</h3>
              <p className="text-[#9CA3AF] text-sm mt-1">148,000+ smart shoppers get our weekly deals digest.</p>
            </div>
            <Link
              href="/newsletter"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#FF6B35] to-[#FF9F43] text-white text-sm font-semibold rounded-xl hover:shadow-[0_0_30px_rgba(255,107,53,0.4)] hover:scale-[1.02] transition-all duration-200 shrink-0"
            >
              Join the Newsletter
              <span>→</span>
            </Link>
          </div>
        </div>

        {/* Main Footer */}
        <div className="py-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF6B35] to-[#FF9F43] flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-sm">
                <span className="text-gradient">SHUTUP</span>
                <span className="text-white">ANDCARTIT</span>
              </span>
            </Link>
            <p className="text-[#9CA3AF] text-sm leading-relaxed mb-5">
              Stop scrolling. Start carting. We find internet-worthy products, test them, and bring you the best deals.
            </p>
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-lg bg-[#0F0F0F] border border-[rgba(255,255,255,0.08)] flex items-center justify-center text-[#9CA3AF] hover:text-white hover:border-[rgba(255,107,53,0.3)] hover:text-[#FF6B35] transition-all duration-200"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-semibold text-sm mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[#9CA3AF] hover:text-white text-sm transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-[rgba(255,255,255,0.06)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#9CA3AF] text-sm">
            © {new Date().getFullYear()} ShutUpAndCartIt. All rights reserved.
          </p>
          <p className="text-[#9CA3AF] text-sm flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-[#FF6B35] fill-[#FF6B35]" /> by deal hunters, for deal hunters.
          </p>
          <p className="text-[#9CA3AF] text-xs">
            We earn commission on purchases. <Link href="/affiliate-disclosure" className="underline hover:text-white">Disclosure</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
