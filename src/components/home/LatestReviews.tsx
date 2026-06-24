"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { BLOG_POSTS } from "@/lib/demo-data";
import { getTimeAgo } from "@/lib/utils";

export function LatestReviews() {
  const posts = BLOG_POSTS.slice(0, 3);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10"
      >
        <div>
          <div className="flex items-center gap-2 mb-2">
            <BookOpen className="w-5 h-5 text-[#FF6B35]" />
            <span className="text-sm font-semibold text-[#FF6B35] uppercase tracking-widest">From the Blog</span>
          </div>
          <h2 className="text-4xl font-black text-white">
            Fresh Takes,{" "}
            <span className="text-gradient">Honest Reviews</span>
          </h2>
        </div>
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF6B35] hover:text-[#FF9F43] transition-colors group whitespace-nowrap">
          All articles <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {posts.map((post, i) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
          >
            <Link href={`/blog/${post.slug}`} className="glass-card rounded-2xl overflow-hidden group flex flex-col h-full block">
              {/* Image */}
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

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-base font-bold text-white group-hover:text-[#FF9F43] transition-colors leading-tight mb-3 line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-sm text-[#9CA3AF] line-clamp-2 mb-4 flex-1">{post.excerpt}</p>

                {/* Author & Meta */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full overflow-hidden bg-[#141414] relative">
                      <Image src={post.author.avatar} alt={post.author.name} fill className="object-cover" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white">{post.author.name}</p>
                      <p className="text-xs text-[#9CA3AF]">{post.author.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-[#9CA3AF]">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {post.read_time}m
                    </span>
                    <span>{getTimeAgo(post.created_at)}</span>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
