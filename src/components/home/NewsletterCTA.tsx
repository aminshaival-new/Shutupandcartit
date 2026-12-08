"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, CheckCircle, Sparkles, Users, Star, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function NewsletterCTA() {
  const [email, setEmail] = useState("");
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
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden"
          style={{
            background: "linear-gradient(135deg, rgba(255,107,53,0.12) 0%, rgba(255,159,67,0.08) 50%, rgba(5,5,5,0.95) 100%)",
            border: "1px solid rgba(255,107,53,0.2)",
          }}
        >
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#FF6B35]/8 blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-[#FF9F43]/6 blur-[80px] pointer-events-none" />

          <div className="relative z-10 p-10 sm:p-16 text-center">
            {/* Icon */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FF6B35] to-[#FF9F43] flex items-center justify-center mx-auto mb-6 shadow-[0_0_40px_rgba(255,107,53,0.4)]"
            >
              <Zap className="w-8 h-8 text-white" />
            </motion.div>

            <span className="text-sm font-semibold text-[#FF6B35] uppercase tracking-widest mb-3 block">
              Free Newsletter
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4 leading-tight">
              Deal Alerts Before{" "}
              <span className="text-gradient">Everyone Else</span>
            </h2>
            <p className="text-lg text-[#9CA3AF] mb-8 max-w-2xl mx-auto">
              Join 148,000+ deal hunters who get our weekly digest of the best products, biggest discounts, and hottest deals—straight to their inbox.
            </p>

            {/* Social proof */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-10">
              {[
                { icon: Users, text: "148K+ subscribers" },
                { icon: Star, text: "4.9/5 rating" },
                { icon: Sparkles, text: "Weekly deals digest" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-2">
                  <item.icon className="w-4 h-4 text-[#FF6B35]" />
                  <span className="text-sm font-semibold text-white">{item.text}</span>
                </div>
              ))}
            </div>

            {/* Form */}
            {submitted ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center gap-3"
              >
                <div className="w-16 h-16 rounded-full bg-[#00C853]/20 border border-[#00C853]/30 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-[#00C853]" />
                </div>
                <p className="text-xl font-bold text-white">You&apos;re in! 🎉</p>
                <p className="text-[#9CA3AF]">Check your email for a confirmation link.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="max-w-md mx-auto">
                <div className="flex gap-3">
                  <div className="flex-1">
                    <Input
                      type="email"
                      placeholder="Your best email..."
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      icon={<Mail className="w-4 h-4" />}
                      error={error}
                    />
                  </div>
                  <Button type="submit" loading={loading} size="md" className="shrink-0 h-11">
                    {loading ? "..." : "Subscribe"}
                  </Button>
                </div>
                <p className="text-xs text-[#9CA3AF] mt-3">
                  No spam, ever. Unsubscribe anytime. We respect your inbox.
                </p>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
