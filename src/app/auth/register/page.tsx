"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Mail, Lock, User, Zap, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-4 pt-16">
      <div className="w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-3xl p-8 animated-border"
        >
          {submitted ? (
            <div className="text-center py-8">
              <div className="w-20 h-20 rounded-full bg-[#00C853]/20 border border-[#00C853]/30 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-[#00C853]" />
              </div>
              <h2 className="text-2xl font-black text-white mb-3">Account Created!</h2>
              <p className="text-[#9CA3AF] mb-6">Check your email to verify your account.</p>
              <Link href="/auth/login">
                <Button size="lg" className="w-full">Sign In</Button>
              </Link>
            </div>
          ) : (
            <>
              <div className="text-center mb-8">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF6B35] to-[#FF9F43] flex items-center justify-center mx-auto mb-4 shadow-[0_0_40px_rgba(255,107,53,0.3)]">
                  <Zap className="w-7 h-7 text-white" />
                </div>
                <h1 className="text-2xl font-black text-white mb-1">Create your account</h1>
                <p className="text-[#9CA3AF] text-sm">Join 148K deal hunters for free</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <Input label="Full Name" placeholder="Your name" value={form.name} onChange={(e) => update("name", e.target.value)} icon={<User className="w-4 h-4" />} />
                <Input label="Email" type="email" placeholder="you@example.com" value={form.email} onChange={(e) => update("email", e.target.value)} icon={<Mail className="w-4 h-4" />} />
                <Input label="Password" type="password" placeholder="Create a strong password" value={form.password} onChange={(e) => update("password", e.target.value)} icon={<Lock className="w-4 h-4" />} />

                <div className="flex items-start gap-3 py-2">
                  <input type="checkbox" id="terms" className="mt-1 accent-[#FF6B35]" />
                  <label htmlFor="terms" className="text-xs text-[#9CA3AF]">
                    I agree to the{" "}
                    <Link href="/terms" className="text-[#FF6B35] hover:underline">Terms of Service</Link> and{" "}
                    <Link href="/privacy" className="text-[#FF6B35] hover:underline">Privacy Policy</Link>.
                    I&apos;d also love to receive deal alerts via email.
                  </label>
                </div>

                <Button type="submit" loading={loading} size="lg" className="w-full" icon={<ArrowRight className="w-5 h-5" />} iconPosition="right">
                  Create Free Account
                </Button>
              </form>

              <p className="text-center text-sm text-[#9CA3AF] mt-6">
                Already have an account?{" "}
                <Link href="/auth/login" className="text-[#FF6B35] hover:text-[#FF9F43] font-semibold transition-colors">Sign in</Link>
              </p>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
