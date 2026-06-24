import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Heart, Zap, Star, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us – ShutUpAndCartIt",
  description: "We're a team of obsessive deal hunters building the internet's most trusted product recommendation platform.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#050505] pt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-[#FF6B35] uppercase tracking-widest mb-4 block">Our Story</span>
          <h1 className="text-5xl sm:text-6xl font-black text-white mb-6 leading-tight">
            We Are the Internet&apos;s{" "}
            <span className="text-gradient">Most Obsessive</span>{" "}
            Deal Hunters
          </h1>
          <p className="text-xl text-[#9CA3AF] max-w-2xl mx-auto leading-relaxed">
            Started by three friends who were tired of influencers promoting products they&apos;d never actually use. We buy everything ourselves and tell you the truth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {[
            { icon: Shield, title: "No Paid Placements", desc: "We never accept payment to feature a product. Our recommendations are entirely based on merit.", color: "#FF6B35" },
            { icon: Heart, title: "We Buy Everything", desc: "Every product we review is purchased with our own money. No PR packages, no early access bribes.", color: "#FF9F43" },
            { icon: Zap, title: "Real-World Testing", desc: "Products are tested in real conditions, not in a sterile lab. We use them like you would.", color: "#00C853" },
            { icon: Star, title: "Transparent Earnings", desc: "Yes, we earn affiliate commissions. But that never influences which products we recommend or how we review them.", color: "#6C63FF" },
          ].map((item) => (
            <div key={item.title} className="glass-card rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: `${item.color}18`, border: `1px solid ${item.color}25` }}>
                <item.icon className="w-6 h-6" style={{ color: item.color }} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-[#9CA3AF] text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center glass-card rounded-2xl p-10">
          <h2 className="text-3xl font-black text-white mb-4">Want to work with us?</h2>
          <p className="text-[#9CA3AF] mb-6">We&apos;re selective about partnerships. If your product is genuinely great, we&apos;d love to test it.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#FF6B35] to-[#FF9F43] text-white font-semibold rounded-xl hover:scale-[1.02] transition-transform">
            Get in Touch <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
