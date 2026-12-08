import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, ArrowRight, BookOpen } from "lucide-react";
import { BLOG_POSTS } from "@/lib/demo-data";
import { Badge } from "@/components/ui/Badge";
import { getTimeAgo } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog – Reviews, Guides & Deal Breakdowns",
  description: "Honest product reviews, buying guides, and the latest deal breakdowns from our team of obsessive deal hunters.",
};

export default function BlogPage() {
  const featured = BLOG_POSTS.filter((p) => p.featured)[0];
  const rest = BLOG_POSTS.filter((p) => !p.featured || p.id !== featured?.id);

  return (
    <div className="min-h-screen bg-[#050505] pt-16">
      {/* Header */}
      <div className="border-b border-[rgba(255,255,255,0.06)] bg-gradient-to-b from-[#0A0A0A] to-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <BookOpen className="w-5 h-5 text-[#FF6B35]" />
            <span className="text-sm font-semibold text-[#FF6B35] uppercase tracking-widest">The Blog</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-3">
            Reviews You Can{" "}
            <span className="text-gradient">Actually Trust</span>
          </h1>
          <p className="text-[#9CA3AF] text-lg max-w-2xl mx-auto">
            No PR packages. No paid placements. Just honest takes from people who bought the thing with their own money.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Featured Post */}
        {featured && (
          <Link href={`/blog/${featured.slug}`} className="block mb-12 group">
            <div className="glass-card rounded-2xl overflow-hidden grid md:grid-cols-2 hover:border-[rgba(255,107,53,0.3)] transition-all duration-300">
              <div className="relative h-64 md:h-auto overflow-hidden">
                <Image
                  src={featured.cover_image}
                  alt={featured.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20" />
                <div className="absolute top-4 left-4">
                  <Badge variant="primary" size="md">Featured</Badge>
                </div>
              </div>
              <div className="p-8 flex flex-col justify-center">
                <Badge variant="outline" size="sm" className="mb-3 self-start">{featured.category}</Badge>
                <h2 className="text-2xl sm:text-3xl font-black text-white mb-4 group-hover:text-[#FF9F43] transition-colors leading-tight">
                  {featured.title}
                </h2>
                <p className="text-[#9CA3AF] mb-6 leading-relaxed">{featured.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full overflow-hidden bg-[#141414] relative">
                      <Image src={featured.author.avatar} alt={featured.author.name} fill className="object-cover" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{featured.author.name}</p>
                      <p className="text-xs text-[#9CA3AF]">{featured.author.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-[#9CA3AF]">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {featured.read_time}min read</span>
                    <span>{getTimeAgo(featured.created_at)}</span>
                  </div>
                </div>
                <div className="mt-6 flex items-center gap-2 text-[#FF6B35] font-semibold group-hover:text-[#FF9F43]">
                  Read Article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </Link>
        )}

        {/* All Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((post, i) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="glass-card rounded-2xl overflow-hidden group hover:border-[rgba(255,107,53,0.3)] transition-all duration-300 flex flex-col">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={post.cover_image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 left-4">
                  <Badge variant="primary" size="sm">{post.category}</Badge>
                </div>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-base font-bold text-white group-hover:text-[#FF9F43] transition-colors leading-tight mb-3 line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-sm text-[#9CA3AF] line-clamp-2 mb-4 flex-1">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full overflow-hidden bg-[#141414] relative">
                      <Image src={post.author.avatar} alt={post.author.name} fill className="object-cover" />
                    </div>
                    <span className="text-xs font-semibold text-white">{post.author.name}</span>
                  </div>
                  <span className="text-xs text-[#9CA3AF] flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {post.read_time}m
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
