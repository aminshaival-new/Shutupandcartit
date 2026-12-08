import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Clock, ArrowLeft, ExternalLink } from "lucide-react";
import { BLOG_POSTS, PRODUCTS } from "@/lib/demo-data";
import { Badge } from "@/components/ui/Badge";
import { ProductCard } from "@/components/products/ProductCard";
import { getTimeAgo } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.seo_title || post.title,
    description: post.seo_description || post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, images: [post.cover_image] },
  };
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const relatedProducts = PRODUCTS.filter((p) => p.category.toLowerCase() === post.category.toLowerCase()).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#050505] pt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Back */}
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-[#9CA3AF] hover:text-white transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>

        {/* Header */}
        <div className="mb-8">
          <Badge variant="primary" size="md" className="mb-4">{post.category}</Badge>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-6 leading-tight">{post.title}</h1>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 pb-6 border-b border-[rgba(255,255,255,0.06)]">
            <div className="flex items-center gap-3">
              <div className="relative w-11 h-11 rounded-full overflow-hidden">
                <Image src={post.author.avatar} alt={post.author.name} fill className="object-cover" />
              </div>
              <div>
                <p className="font-semibold text-white">{post.author.name}</p>
                <p className="text-sm text-[#9CA3AF]">{post.author.role}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm text-[#9CA3AF]">
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {post.read_time} min read</span>
              <span>{getTimeAgo(post.created_at)}</span>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative h-72 sm:h-[420px] rounded-2xl overflow-hidden mb-10">
          <Image src={post.cover_image} alt={post.title} fill className="object-cover" priority />
        </div>

        {/* Article Content */}
        <div className="prose prose-invert max-w-none mb-12">
          <p className="text-xl text-[#9CA3AF] leading-relaxed mb-6 font-medium">{post.excerpt}</p>

          {/* Mock article body */}
          {[
            "The market for wireless earbuds has exploded in the past few years. With dozens of options at every price point, it can be overwhelming to figure out what's actually worth your hard-earned money.",
            "We tested over 40 pairs across six months, spending real money on each one. No PR samples, no sponsored content—just honest assessments from people who care deeply about audio quality, comfort, and value.",
            "What we found was surprising: the best product doesn't always come from the biggest brand, and the most expensive option is rarely the best choice for most people.",
            "In this guide, we break down our top picks by category: best overall, best value, best for commuters, best for gym use, and best for audiophiles. We also explain exactly what to look for when shopping, so you can make the best choice for your specific needs.",
          ].map((p, i) => (
            <p key={i} className="text-[#9CA3AF] leading-relaxed mb-5">{p}</p>
          ))}

          {/* Key Takeaways */}
          <div className="glass-card rounded-2xl p-6 my-8 border-l-4 border-[#FF6B35]">
            <h3 className="text-lg font-bold text-white mb-4">Key Takeaways</h3>
            <ul className="space-y-2">
              {["AirPods Pro 2 remain the best overall choice for Apple users", "Sony WH-1000XM5 leads in over-ear noise cancellation", "Bose QC Ultra Earbuds offer the best spatial audio experience", "Budget picks under $50 have improved dramatically"].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[#9CA3AF] text-sm">
                  <span className="text-[#FF6B35] mt-0.5">→</span> {item}
                </li>
              ))}
            </ul>
          </div>

          {[
            "Battery life has become a key differentiator. The days of earbuds dying after 4 hours are mostly behind us—now expect 6-8 hours of listening time, with cases providing 20-30 hours of total charge.",
            "Active Noise Cancellation quality varies enormously between products. The gap between good ANC and great ANC is significant, especially for travel and open-plan offices.",
          ].map((p, i) => (
            <p key={i} className="text-[#9CA3AF] leading-relaxed mb-5">{p}</p>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-12">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="default" size="sm">#{tag}</Badge>
          ))}
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-4">
            <h2 className="text-2xl font-bold text-white mb-6">Products Mentioned in This Article</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
