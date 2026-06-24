"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, CheckCircle, Sparkles, Star, Users, Zap, Shield, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

const BENEFITS = [
  { icon: Zap, title: "Weekly Deal Digest", desc: "Best deals every Sunday before they go mainstream" },
  { icon: Star, title: "Exclusive Subscriber Deals", desc: "Deals only our subscribers get access to" },
  { icon: Clock, title: "Flash Deal Alerts", desc: "Real-time alerts for limited-time offers" },
  { icon: Shield, title: "Honest Reviews First", desc: "New reviews land in your inbox before publishing" },
];

const TESTIMONIALS = [
  { name: "Marcus T.", text: "Saved $847 this year thanks to SUACI's alerts. This newsletter is genuinely good.", avatar: "M" },
  { name: "Sarah K.", text: "Finally a deal newsletter that doesn't feel like spam. Every email has something worth buying.", avatar: "S" },
  { name: "David L.", text: "The tech deals section alone is worth subscribing for. Found my Sony XM5s at the lowest price ever.", avatar: "D" },
];

export default function NewsletterPage() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    setLoading(true);
    setError("");
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#050505] pt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left - Info */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(255,107,53,0.12)] border border-[rgba(255,107,53,0.25)] mb-6">
              <Mail className="w-4 h-4 text-[#FF6B35]" />
              <span className="text-sm font-semibold text-[#FF6B35]">Free Newsletter</span>
            </div>

            <h1 className="text-5xl sm:text-6xl font-black text-white leading-tight mb-6">
              Get the Best Deals,{" "}
              <span className="text-gradient">First.</span>
            </h1>

            <p className="text-xl text-[#9CA3AF] leading-relaxed mb-10">
              Join 148,000+ smart shoppers who never overpay. Weekly deals digest, flash deal alerts, and exclusive subscriber-only offers.
            </p>

            {/* Benefits */}
            <div className="space-y-4 mb-10">
              {BENEFITS.map((b, i) => (
                <motion.div
                  key={b.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-[rgba(255,107,53,0.1)] border border-[rgba(255,107,53,0.2)] flex items-center justify-center shrink-0">
                    <b.icon className="w-5 h-5 text-[#FF6B35]" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">{b.title}</p>
                    <p className="text-sm text-[#9CA3AF]">{b.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social Proof Numbers */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[rgba(255,255,255,0.06)]">
              {[
                { value: "148K+", label: "Subscribers" },
                { value: "4.9/5", label: "Rating" },
                { value: "$4.2M", label: "Saved by readers" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-2xl font-black text-gradient">{stat.value}</p>
                  <p className="text-xs text-[#9CA3AF]">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="glass-card rounded-3xl p-8 animated-border">
              {submitted ? (
                <div className="text-center py-8">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", duration: 0.5 }}>
                    <div className="w-20 h-20 rounded-full bg-[#00C853]/20 border border-[#00C853]/30 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-[#00C853]" />
                    </div>
                  </motion.div>
                  <h2 className="text-3xl font-black text-white mb-3">You&apos;re In! 🎉</h2>
                  <p className="text-[#9CA3AF] mb-6">
                    Welcome to the inner circle. Check your email for a confirmation link.
                  </p>
                  <p className="text-sm text-[#9CA3AF] bg-[#141414] rounded-xl p-3">
                    Next issue drops Sunday. Get ready for the best deals of the week.
                  </p>
                </div>
              ) : (
                <>
                  <div className="text-center mb-8">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FF6B35] to-[#FF9F43] flex items-center justify-center mx-auto mb-4 shadow-[0_0_40px_rgba(255,107,53,0.3)]">
                      <Sparkles className="w-8 h-8 text-white" />
                    </div>
                    <h2 className="text-2xl font-black text-white mb-2">Join the Club</h2>
                    <p className="text-[#9CA3AF] text-sm">148,000 subscribers can&apos;t be wrong</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                      label="First Name"
                      placeholder="Your name..."
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                    <Input
                      label="Email Address"
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      icon={<Mail className="w-4 h-4" />}
                      error={error}
                    />

                    <Button type="submit" loading={loading} size="lg" className="w-full" icon={<ArrowRight className="w-5 h-5" />} iconPosition="right">
                      {loading ? "Subscribing..." : "Subscribe Free"}
                    </Button>
                  </form>

                  <p className="text-xs text-[#9CA3AF] text-center mt-4">
                    Zero spam. Unsubscribe anytime. We respect your inbox.
                  </p>
                </>
              )}
            </div>

            {/* Testimonials */}
            <div className="mt-6 space-y-3">
              {TESTIMONIALS.map((t, i) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="glass-card rounded-xl p-4 flex items-start gap-3"
                >
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#FF6B35] to-[#FF9F43] flex items-center justify-center text-white font-bold text-sm shrink-0">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white mb-0.5">{t.name}</p>
                    <p className="text-xs text-[#9CA3AF]">&quot;{t.text}&quot;</p>
                    <div className="flex items-center gap-0.5 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 text-[#FF9F43] fill-[#FF9F43]" />
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
